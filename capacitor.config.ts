import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.viktry.app',
  appName: 'VIKTRY',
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
