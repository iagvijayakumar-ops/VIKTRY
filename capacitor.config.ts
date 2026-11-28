import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.vijtry.app',
  appName: 'VIJTRY',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  },
  plugins: {
    Haptics: {},
    StatusBar: {
      style: 'DARK',
      backgroundColor: '#080A0F'
    }
  }
};

export default config;
