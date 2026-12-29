/**
 * Lesson runner — a small Python subset interpreter.
 *
 * Unit 1 only needs print(), variables, numbers and strings, input(), int(),
 * str(), simple arithmetic and if / elif / else. This runner executes that
 * subset in the browser so fix-code and write-code exercises give real
 * feedback before the Pyodide worker (a later phase) takes over.
 *
 * Anything outside the subset reports a SyntaxError. The code written by the
 * learner is always real Python: keywords stay in English.
 */

type PyType = 'int' | 'float' | 'str' | 'bool' | 'none';

interface PyVal {
  t: PyType;
  v: number | string | boolean | null;
}

export interface PyRunError {
  name: string;
  message: string;
  line: number;
}

export interface PyRunResult {
  ok: boolean;
  stdout: string;
  error?: PyRunError;
}

export interface PyTestResult {
  test: string;
  passed: boolean;
  message?: string;
}

export interface PyTestsResult {
  ok: boolean;
  stdout: string;
  error?: PyRunError;
  results: PyTestResult[];
}

/* ---------------------------------------------------------------- values */

const pyInt = (n: number): PyVal => ({ t: 'int', v: Math.trunc(n) });
const pyFloat = (n: number): PyVal => ({ t: 'float', v: n });
const pyStr = (s: string): PyVal => ({ t: 'str', v: s });
const pyBool = (b: boolean): PyVal => ({ t: 'bool', v: b });
const PY_NONE: PyVal = { t: 'none', v: null };

const TYPE_NAMES: Record<PyType, string> = {
  int: 'int',
  float: 'float',
  str: 'str',
  bool: 'bool',
  none: 'NoneType',
};

class PyError extends Error {
  pyName: string;
  line: number;

  constructor(pyName: string, message: string, line: number) {
    super(message);
    this.pyName = pyName;
    this.line = line;
  }
}

function truthy(value: PyVal): boolean {
  if (value.t === 'none') return false;
  if (value.t === 'bool') return value.v === true;
  if (value.t === 'int' || value.t === 'float') return (value.v as number) !== 0;
  return (value.v as string) !== '';
}

function formatNumber(t: 'int' | 'float', v: number): string {
  if (t === 'int') return String(v);
  if (Number.isNaN(v)) return 'nan';
  if (!Number.isFinite(v)) return v > 0 ? 'inf' : '-inf';
  const s = String(v);
  return s.includes('.') || s.includes('e') ? s : `${s}.0`;
}

function toText(value: PyVal): string {
  switch (value.t) {
    case 'str':
      return value.v as string;
    case 'int':
    case 'float':
      return formatNumber(value.t, value.v as number);
    case 'bool':
      return value.v ? 'True' : 'False';
    default:
      return 'None';
  }
}

/* --------------------------------------------------------------- tokens */

interface Token {
  kind: 'num' | 'str' | 'name' | 'op';
  text: string;
}

const TWO_CHAR_OPS = ['==', '!=', '<=', '>=', '//', '**'];
const ONE_CHAR_OPS = '+-*/%<>=(),:.';

function tokenize(source: string, line: number): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  while (i < source.length) {
    const ch = source[i];
    if (ch === ' ' || ch === '\t') {
      i += 1;
      continue;
    }
    if (ch === '#') break;
    if (ch === '"' || ch === "'") {
      const quote = ch;
      let out = '';
      i += 1;
      let closed = false;
      while (i < source.length) {
        const c = source[i];
        if (c === '\\' && i + 1 < source.length) {
          const next = source[i + 1];
          out += next === 'n' ? '\n' : next === 't' ? '\t' : next;
          i += 2;
          continue;
        }
        if (c === quote) {
          closed = true;
          i += 1;
          break;
        }
        out += c;
        i += 1;
      }
      if (!closed) throw new PyError('SyntaxError', 'unterminated string literal', line);
      tokens.push({ kind: 'str', text: out });
      continue;
    }
    if (/[0-9]/.test(ch) || (ch === '.' && /[0-9]/.test(source[i + 1] ?? ''))) {
      let j = i;
      while (j < source.length && /[0-9]/.test(source[j])) j += 1;
      if (source[j] === '.') {
        j += 1;
        while (j < source.length && /[0-9]/.test(source[j])) j += 1;
      }
      tokens.push({ kind: 'num', text: source.slice(i, j) });
      i = j;
      continue;
    }
    if (/[A-Za-z_]/.test(ch)) {
      let j = i;
      while (j < source.length && /[A-Za-z0-9_]/.test(source[j])) j += 1;
      tokens.push({ kind: 'name', text: source.slice(i, j) });
      i = j;
      continue;
    }
    const two = source.slice(i, i + 2);
    if (TWO_CHAR_OPS.includes(two)) {
      tokens.push({ kind: 'op', text: two });
      i += 2;
      continue;
    }
    if (ONE_CHAR_OPS.includes(ch)) {
      tokens.push({ kind: 'op', text: ch });
      i += 1;
      continue;
    }
    throw new PyError('SyntaxError', `invalid character '${ch}'`, line);
  }
  return tokens;
}

/* ------------------------------------------------------------------ AST */

type Expr =
  | { kind: 'lit'; value: PyVal }
  | { kind: 'name'; name: string }
  | { kind: 'unary'; op: string; operand: Expr }
  | { kind: 'binary'; op: string; left: Expr; right: Expr }
  | { kind: 'call'; name: string; args: Expr[] }
  | { kind: 'method'; target: Expr; method: string; args: Expr[] };

type Stmt =
  | { kind: 'assign'; name: string; expr: Expr; line: number }
  | { kind: 'expr'; expr: Expr; line: number }
  | { kind: 'pass'; line: number }
  | { kind: 'if'; branches: Array<{ test: Expr | null; body: Stmt[] }>; line: number };

class ExprParser {
  private toks: Token[];
  private pos = 0;
  private line: number;

  constructor(toks: Token[], line: number) {
    this.toks = toks;
    this.line = line;
  }

  parse(): Expr {
    const expr = this.parseOr();
    if (this.pos < this.toks.length) {
      throw new PyError('SyntaxError', 'invalid syntax', this.line);
    }
    return expr;
  }

  private peek(): Token | undefined {
    return this.toks[this.pos];
  }

  private isOp(text: string): boolean {
    const tok = this.peek();
    return tok !== undefined && tok.kind === 'op' && tok.text === text;
  }

  private isName(text: string): boolean {
    const tok = this.peek();
    return tok !== undefined && tok.kind === 'name' && tok.text === text;
  }

  private expectOp(text: string): void {
    if (!this.isOp(text)) throw new PyError('SyntaxError', `expected '${text}'`, this.line);
    this.pos += 1;
  }

  private parseOr(): Expr {
    let left = this.parseAnd();
    while (this.isName('or')) {
      this.pos += 1;
      left = { kind: 'binary', op: 'or', left, right: this.parseAnd() };
    }
    return left;
  }

  private parseAnd(): Expr {
    let left = this.parseNot();
    while (this.isName('and')) {
      this.pos += 1;
      left = { kind: 'binary', op: 'and', left, right: this.parseNot() };
    }
    return left;
  }

  private parseNot(): Expr {
    if (this.isName('not')) {
      this.pos += 1;
      return { kind: 'unary', op: 'not', operand: this.parseNot() };
    }
    return this.parseComparison();
  }

  private parseComparison(): Expr {
    let left = this.parseAdditive();
    const ops = ['==', '!=', '<', '>', '<=', '>='];
    while (true) {
      const tok = this.peek();
      if (tok === undefined || tok.kind !== 'op' || !ops.includes(tok.text)) break;
      this.pos += 1;
      left = { kind: 'binary', op: tok.text, left, right: this.parseAdditive() };
    }
    return left;
  }

  private parseAdditive(): Expr {
    let left = this.parseTerm();
    while (this.isOp('+') || this.isOp('-')) {
      const op = this.toks[this.pos].text;
      this.pos += 1;
      left = { kind: 'binary', op, left, right: this.parseTerm() };
    }
    return left;
  }

  private parseTerm(): Expr {
    let left = this.parseUnary();
    while (this.isOp('*') || this.isOp('/') || this.isOp('//') || this.isOp('%')) {
      const op = this.toks[this.pos].text;
      this.pos += 1;
      left = { kind: 'binary', op, left, right: this.parseUnary() };
    }
    return left;
  }

  private parseUnary(): Expr {
    if (this.isOp('-') || this.isOp('+')) {
      const op = this.toks[this.pos].text;
      this.pos += 1;
      return { kind: 'unary', op, operand: this.parseUnary() };
    }
    return this.parsePower();
  }

  private parsePower(): Expr {
    const base = this.parsePostfix();
    if (this.isOp('**')) {
      this.pos += 1;
      return { kind: 'binary', op: '**', left: base, right: this.parseUnary() };
    }
    return base;
  }

  private parsePostfix(): Expr {
    let expr = this.parsePrimary();
    while (this.isOp('.')) {
      this.pos += 1;
      const name = this.peek();
      if (name === undefined || name.kind !== 'name') {
        throw new PyError('SyntaxError', 'invalid syntax', this.line);
      }
      this.pos += 1;
      const args: Expr[] = [];
      if (this.isOp('(')) {
        this.pos += 1;
        args.push(...this.parseArgs());
      }
      expr = { kind: 'method', target: expr, method: name.text, args };
    }
    return expr;
  }

  private parseArgs(): Expr[] {
    const args: Expr[] = [];
    if (this.isOp(')')) {
      this.pos += 1;
      return args;
    }
    while (true) {
      args.push(this.parseOr());
      if (this.isOp(',')) {
        this.pos += 1;
        if (this.isOp(')')) {
          this.pos += 1;
          return args;
        }
        continue;
      }
      this.expectOp(')');
      return args;
    }
  }

  private parsePrimary(): Expr {
    const tok = this.peek();
    if (tok === undefined) throw new PyError('SyntaxError', 'invalid syntax', this.line);
    if (tok.kind === 'num') {
      this.pos += 1;
      return tok.text.includes('.')
        ? { kind: 'lit', value: pyFloat(Number(tok.text)) }
        : { kind: 'lit', value: pyInt(Number(tok.text)) };
    }
    if (tok.kind === 'str') {
      this.pos += 1;
      return { kind: 'lit', value: pyStr(tok.text) };
    }
    if (tok.kind === 'name') {
      this.pos += 1;
      if (tok.text === 'True') return { kind: 'lit', value: pyBool(true) };
      if (tok.text === 'False') return { kind: 'lit', value: pyBool(false) };
      if (tok.text === 'None') return { kind: 'lit', value: PY_NONE };
      if (this.isOp('(')) {
        this.pos += 1;
        return { kind: 'call', name: tok.text, args: this.parseArgs() };
      }
      return { kind: 'name', name: tok.text };
    }
    if (tok.kind === 'op' && tok.text === '(') {
      this.pos += 1;
      const inner = this.parseOr();
      this.expectOp(')');
      return inner;
    }
    throw new PyError('SyntaxError', 'invalid syntax', this.line);
  }
}

function parseExpression(source: string, line: number): Expr {
  return new ExprParser(tokenize(source, line), line).parse();
}

/* -------------------------------------------------------- program parser */

interface SourceLine {
  indent: number;
  code: string;
  line: number;
}

function splitColon(tokens: Token[], line: number): { head: Token[]; tail: Token[] } {
  const at = tokens.findIndex((tok) => tok.kind === 'op' && tok.text === ':');
  if (at === -1) throw new PyError('SyntaxError', "expected ':'", line);
  return { head: tokens.slice(0, at), tail: tokens.slice(at + 1) };
}

function parseSimple(tokens: Token[], line: number): Stmt | null {
  if (tokens.length === 0) return null;
  const first = tokens[0];
  if (first.kind === 'name' && first.text === 'pass' && tokens.length === 1) {
    return { kind: 'pass', line };
  }
  if (first.kind === 'name' && tokens[1]?.kind === 'op' && tokens[1].text === '=') {
    if (tokens.length < 3) throw new PyError('SyntaxError', 'invalid syntax', line);
    return { kind: 'assign', name: first.text, expr: new ExprParser(tokens.slice(2), line).parse(), line };
  }
  return { kind: 'expr', expr: new ExprParser(tokens, line).parse(), line };
}

function sourceLines(source: string): SourceLine[] {
  const out: SourceLine[] = [];
  source
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .forEach((raw, index) => {
      const code = raw.replace(/\t/g, '    ').replace(/\s+$/, '');
      const trimmed = code.trimStart();
      if (trimmed === '' || trimmed.startsWith('#')) return;
      out.push({ indent: code.length - trimmed.length, code: trimmed, line: index + 1 });
    });
  return out;
}

const UNSUPPORTED = ['for', 'while', 'def', 'class', 'import', 'try', 'with'];

class ProgramParser {
  private lines: SourceLine[];
  private pos = 0;

  constructor(lines: SourceLine[]) {
    this.lines = lines;
  }

  parseProgram(): Stmt[] {
    if (this.lines.length > 0 && this.lines[0].indent !== 0) {
      throw new PyError('IndentationError', 'unexpected indent', this.lines[0].line);
    }
    const body: Stmt[] = [];
    while (this.pos < this.lines.length) {
      body.push(this.parseStmt(0));
    }
    return body;
  }

  private parseStmt(indent: number): Stmt {
    const cur = this.lines[this.pos];
    const { line, code } = cur;
    const first = code.split(/\s/, 1)[0];
    if (UNSUPPORTED.includes(first)) {
      throw new PyError('SyntaxError', `'${first}' is not supported in this lesson`, line);
    }
    if (/^(elif|else)\b/.test(code)) {
      throw new PyError('SyntaxError', 'invalid syntax', line);
    }

    const tokens = tokenize(code, line);
    const head = tokens[0];
    if (head !== undefined && head.kind === 'name' && head.text === 'if') {
      return this.parseIf(indent);
    }
    this.pos += 1;
    const stmt = parseSimple(tokens, line);
    if (stmt === null) throw new PyError('SyntaxError', 'invalid syntax', line);
    return stmt;
  }

  private parseIf(indent: number): Stmt {
    const branches: Array<{ test: Expr | null; body: Stmt[] }> = [];
    const firstLine = this.lines[this.pos].line;
    let kind = 'if';

    while (true) {
      const cur = this.lines[this.pos];
      const tokens = tokenize(cur.code, cur.line);
      const keyword = tokens[0];
      if (keyword === undefined || keyword.kind !== 'name' || keyword.text !== kind) break;

      if (kind === 'else') {
        const rest = tokens.slice(1);
        if (rest.length === 0 || rest[0].kind !== 'op' || rest[0].text !== ':') {
          throw new PyError('SyntaxError', "expected ':'", cur.line);
        }
        const tail = rest.slice(1);
        this.pos += 1;
        const body = tail.length > 0 ? this.inlineSuite(tail, cur.line, indent) : this.parseSuite(indent);
        branches.push({ test: null, body });
        break;
      }

      const { head, tail } = splitColon(tokens.slice(1), cur.line);
      if (head.length === 0) throw new PyError('SyntaxError', 'invalid syntax', cur.line);
      const test = new ExprParser(head, cur.line).parse();
      this.pos += 1;
      const body = tail.length > 0 ? this.inlineSuite(tail, cur.line, indent) : this.parseSuite(indent);
      branches.push({ test, body });

      const next = this.lines[this.pos];
      if (next !== undefined && next.indent === indent) {
        const kw = next.code.split(/\s/, 1)[0].replace(/:$/, '');
        if (kw === 'elif') {
          kind = 'elif';
          continue;
        }
        if (kw === 'else') {
          kind = 'else';
          continue;
        }
      }
      break;
    }

    return { kind: 'if', branches, line: firstLine };
  }

  private inlineSuite(tail: Token[], line: number, indent: number): Stmt[] {
    const next = this.lines[this.pos];
    if (next !== undefined && next.indent > indent) {
      throw new PyError('IndentationError', 'unexpected indent', next.line);
    }
    const stmt = parseSimple(tail, line);
    return stmt === null ? [] : [stmt];
  }

  private parseSuite(parentIndent: number): Stmt[] {
    const first = this.lines[this.pos];
    if (first === undefined || first.indent <= parentIndent) {
      throw new PyError('IndentationError', 'expected an indented block', first?.line ?? 0);
    }
    const blockIndent = first.indent;
    const body: Stmt[] = [];
    while (this.pos < this.lines.length) {
      const cur = this.lines[this.pos];
      if (cur.indent < blockIndent) break;
      if (cur.indent > blockIndent) {
        throw new PyError('IndentationError', 'unexpected indent', cur.line);
      }
      body.push(this.parseStmt(blockIndent));
    }
    return body;
  }
}

function parseProgram(source: string): Stmt[] {
  return new ProgramParser(sourceLines(source)).parseProgram();
}

/* -------------------------------------------------------------- runtime */

interface RunContext {
  stdout: string[];
  stdin: string[];
  stdinPos: number;
  env: Map<string, PyVal>;
}

function typeMismatch(op: string, a: PyVal, b: PyVal, line: number): PyError {
  return new PyError(
    'TypeError',
    `unsupported operand type(s) for ${op}: '${TYPE_NAMES[a.t]}' and '${TYPE_NAMES[b.t]}'`,
    line,
  );
}

function binary(op: string, a: PyVal, b: PyVal, line: number): PyVal {
  if (op === 'and') return truthy(a) ? b : a;
  if (op === 'or') return truthy(a) ? a : b;

  if (op === '==') {
    const numeric = (v: PyVal) => v.t === 'int' || v.t === 'float';
    if (numeric(a) && numeric(b)) return pyBool(a.v === b.v);
    return pyBool(a.t === b.t && a.v === b.v);
  }
  if (op === '!=') {
    const eq = binary('==', a, b, line);
    return pyBool(!eq.v);
  }

  const numA = a.t === 'int' || a.t === 'float' ? (a.v as number) : null;
  const numB = b.t === 'int' || b.t === 'float' ? (b.v as number) : null;

  if (op === '+' && a.t === 'str' && b.t === 'str') return pyStr((a.v as string) + (b.v as string));
  if (op === '+' && a.t === 'str' && b.t !== 'str') {
    throw new PyError('TypeError', `can only concatenate str (not "${TYPE_NAMES[b.t]}") to str`, line);
  }
  if (op === '*' && a.t === 'str' && b.t === 'int') return pyStr((a.v as string).repeat(Math.max(0, numB ?? 0)));
  if (op === '*' && a.t === 'int' && b.t === 'str') return pyStr((b.v as string).repeat(Math.max(0, numA ?? 0)));

  if (numA === null || numB === null) throw typeMismatch(op, a, b, line);
  const isFloat = a.t === 'float' || b.t === 'float';

  switch (op) {
    case '+':
      return isFloat ? pyFloat(numA + numB) : pyInt(numA + numB);
    case '-':
      return isFloat ? pyFloat(numA - numB) : pyInt(numA - numB);
    case '*':
      return isFloat ? pyFloat(numA * numB) : pyInt(numA * numB);
    case '/':
      if (numB === 0) throw new PyError('ZeroDivisionError', 'division by zero', line);
      return pyFloat(numA / numB);
    case '//':
      if (numB === 0) throw new PyError('ZeroDivisionError', 'integer division or modulo by zero', line);
      return isFloat ? pyFloat(Math.floor(numA / numB)) : pyInt(Math.floor(numA / numB));
    case '%':
      if (numB === 0) throw new PyError('ZeroDivisionError', 'integer modulo by zero', line);
      return isFloat ? pyFloat(numA % numB) : pyInt(numA % numB);
    case '**':
      return isFloat ? pyFloat(numA ** numB) : pyInt(numA ** numB);
    case '<':
    case '>':
    case '<=':
    case '>=': {
      if (a.t === 'str' && b.t === 'str') {
        const sa = a.v as string;
        const sb = b.v as string;
        const result = op === '<' ? sa < sb : op === '>' ? sa > sb : op === '<=' ? sa <= sb : sa >= sb;
        return pyBool(result);
      }
      const result = op === '<' ? numA < numB : op === '>' ? numA > numB : op === '<=' ? numA <= numB : numA >= numB;
      return pyBool(result);
    }
    default:
      throw new PyError('SyntaxError', `unknown operator '${op}'`, line);
  }
}

function callBuiltin(name: string, args: PyVal[], ctx: RunContext, line: number): PyVal {
  switch (name) {
    case 'print': {
      ctx.stdout.push(args.map(toText).join(' '));
      return PY_NONE;
    }
    case 'input': {
      if (args.length > 1) throw new PyError('TypeError', 'input() takes at most 1 argument', line);
      if (ctx.stdinPos >= ctx.stdin.length) {
        throw new PyError('EOFError', 'input() got no data', line);
      }
      const value = ctx.stdin[ctx.stdinPos];
      ctx.stdinPos += 1;
      return pyStr(value);
    }
    case 'str': {
      const arg = args[0] ?? PY_NONE;
      return pyStr(toText(arg));
    }
    case 'int': {
      const arg = args[0] ?? pyInt(0);
      if (arg.t === 'int') return arg;
      if (arg.t === 'float') return pyInt(arg.v as number);
      if (arg.t === 'bool') return pyInt(arg.v ? 1 : 0);
      if (arg.t === 'str') {
        const text = (arg.v as string).trim();
        if (!/^[+-]?\d+$/.test(text)) {
          throw new PyError('ValueError', `invalid literal for int() with base 10: '${arg.v as string}'`, line);
        }
        return pyInt(Number(text));
      }
      throw new PyError('TypeError', 'int() argument must be a string or a number', line);
    }
    case 'float': {
      const arg = args[0] ?? pyFloat(0);
      if (arg.t === 'float') return arg;
      if (arg.t === 'int' || arg.t === 'bool') return pyFloat(Number(arg.v));
      if (arg.t === 'str') {
        const text = (arg.v as string).trim();
        const value = Number(text);
        if (text === '' || Number.isNaN(value)) {
          throw new PyError('ValueError', `could not convert string to float: '${arg.v as string}'`, line);
        }
        return pyFloat(value);
      }
      throw new PyError('TypeError', 'float() argument must be a string or a number', line);
    }
    case 'bool':
      return pyBool(truthy(args[0] ?? PY_NONE));
    case 'len': {
      const arg = args[0] ?? PY_NONE;
      if (arg.t !== 'str') throw new PyError('TypeError', `object of type '${TYPE_NAMES[arg.t]}' has no len()`, line);
      return pyInt((arg.v as string).length);
    }
    case 'abs': {
      const arg = args[0] ?? pyInt(0);
      if (arg.t === 'int') return pyInt(Math.abs(arg.v as number));
      if (arg.t === 'float') return pyFloat(Math.abs(arg.v as number));
      throw new PyError('TypeError', `bad operand type for abs(): '${TYPE_NAMES[arg.t]}'`, line);
    }
    case 'round': {
      const arg = args[0] ?? pyInt(0);
      if (arg.t === 'int') return arg;
      if (arg.t === 'float') {
        const digits = args[1];
        if (digits !== undefined && digits.t === 'int') {
          const factor = 10 ** (digits.v as number);
          return pyFloat(Math.round((arg.v as number) * factor) / factor);
        }
        return pyInt(Math.round(arg.v as number));
      }
      throw new PyError('TypeError', `type ${TYPE_NAMES[arg.t]} doesn't define __round__ method`, line);
    }
    case 'type': {
      const arg = args[0] ?? PY_NONE;
      return pyStr(`<class '${TYPE_NAMES[arg.t]}'>`);
    }
    default:
      throw new PyError('NameError', `name '${name}' is not defined`, line);
  }
}

function evalExpr(expr: Expr, ctx: RunContext, line: number): PyVal {
  switch (expr.kind) {
    case 'lit':
      return expr.value;
    case 'name': {
      const value = ctx.env.get(expr.name);
      if (value === undefined) throw new PyError('NameError', `name '${expr.name}' is not defined`, line);
      return value;
    }
    case 'unary': {
      const operand = evalExpr(expr.operand, ctx, line);
      if (expr.op === 'not') return pyBool(!truthy(operand));
      if (operand.t === 'int') return expr.op === '-' ? pyInt(-(operand.v as number)) : operand;
      if (operand.t === 'float') return expr.op === '-' ? pyFloat(-(operand.v as number)) : operand;
      throw new PyError('TypeError', `bad operand type for unary ${expr.op}: '${TYPE_NAMES[operand.t]}'`, line);
    }
    case 'binary': {
      if (expr.op === 'and') {
        const left = evalExpr(expr.left, ctx, line);
        return truthy(left) ? evalExpr(expr.right, ctx, line) : left;
      }
      if (expr.op === 'or') {
        const left = evalExpr(expr.left, ctx, line);
        return truthy(left) ? left : evalExpr(expr.right, ctx, line);
      }
      return binary(expr.op, evalExpr(expr.left, ctx, line), evalExpr(expr.right, ctx, line), line);
    }
    case 'call': {
      const args = expr.args.map((arg) => evalExpr(arg, ctx, line));
      const local = ctx.env.get(expr.name);
      if (local !== undefined) {
        throw new PyError('TypeError', `'${TYPE_NAMES[local.t]}' object is not callable`, line);
      }
      return callBuiltin(expr.name, args, ctx, line);
    }
    case 'method': {
      const target = evalExpr(expr.target, ctx, line);
      const args = expr.args.map((arg) => evalExpr(arg, ctx, line));
      if (target.t !== 'str') {
        throw new PyError('AttributeError', `'${TYPE_NAMES[target.t]}' object has no attribute '${expr.method}'`, line);
      }
      const text = target.v as string;
      const noArgs = () => {
        if (args.length > 0) throw new PyError('TypeError', `${expr.method}() takes no arguments`, line);
      };
      switch (expr.method) {
        case 'upper':
          noArgs();
          return pyStr(text.toUpperCase());
        case 'lower':
          noArgs();
          return pyStr(text.toLowerCase());
        case 'strip':
          noArgs();
          return pyStr(text.trim());
        case 'title':
          noArgs();
          return pyStr(text.replace(/\b\w/g, (c) => c.toUpperCase()));
        case 'capitalize':
          noArgs();
          return pyStr(text.charAt(0).toUpperCase() + text.slice(1).toLowerCase());
        default:
          throw new PyError('AttributeError', `'str' object has no attribute '${expr.method}'`, line);
      }
    }
  }
}

function execBlock(stmts: Stmt[], ctx: RunContext): void {
  for (const stmt of stmts) {
    switch (stmt.kind) {
      case 'pass':
        break;
      case 'assign':
        ctx.env.set(stmt.name, evalExpr(stmt.expr, ctx, stmt.line));
        break;
      case 'expr':
        evalExpr(stmt.expr, ctx, stmt.line);
        break;
      case 'if': {
        for (const branch of stmt.branches) {
          if (branch.test === null || truthy(evalExpr(branch.test, ctx, stmt.line))) {
            execBlock(branch.body, ctx);
            break;
          }
        }
        break;
      }
    }
  }
}

function splitStdin(stdin: string | undefined): string[] {
  if (stdin === undefined || stdin === '') return [];
  return stdin.replace(/\r\n?/g, '\n').replace(/\n$/, '').split('\n');
}

function joinStdout(lines: string[]): string {
  return lines.length === 0 ? '' : `${lines.join('\n')}\n`;
}

function toRunError(err: unknown): PyRunError {
  if (err instanceof PyError) return { name: err.pyName, message: err.message, line: err.line };
  return { name: 'Error', message: err instanceof Error ? err.message : String(err), line: 0 };
}

/** Run a short Python program. Trailing newline is kept in `stdout`. */
export function runPython(code: string, stdin?: string): PyRunResult {
  try {
    const program = parseProgram(code);
    const ctx: RunContext = { stdout: [], stdin: splitStdin(stdin), stdinPos: 0, env: new Map() };
    execBlock(program, ctx);
    return { ok: true, stdout: joinStdout(ctx.stdout) };
  } catch (err) {
    return { ok: false, stdout: '', error: toRunError(err) };
  }
}

/**
 * Run a program and then check plain Python assertions against its final
 * variables. Inside a test, `output` holds what the program printed (without
 * the final newline), e.g. `output == "Salom"` or `a == 7`.
 */
export function runTests(code: string, tests: string[], stdin?: string): PyTestsResult {
  const ctx: RunContext = { stdout: [], stdin: splitStdin(stdin), stdinPos: 0, env: new Map() };
  try {
    const program = parseProgram(code);
    execBlock(program, ctx);
  } catch (err) {
    const error = toRunError(err);
    return { ok: false, stdout: '', error, results: [] };
  }
  const stdout = joinStdout(ctx.stdout);
  ctx.env.set('output', pyStr(stdout.replace(/\n$/, '')));
  const results: PyTestResult[] = tests.map((test) => {
    try {
      const expr = parseExpression(test, 0);
      const value = evalExpr(expr, { ...ctx, stdout: [] }, 0);
      return truthy(value) ? { test, passed: true } : { test, passed: false, message: 'assertion failed' };
    } catch (err) {
      const error = err instanceof PyError ? `${err.pyName}: ${err.message}` : String(err);
      return { test, passed: false, message: error };
    }
  });
  return { ok: true, stdout, results };
}
