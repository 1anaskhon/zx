import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.swallow.app',
  appName: 'Swallow',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
};

export default config;
