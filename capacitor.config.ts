import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.forma.app',
  appName: 'FORMA',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  },
  plugins: {
    Haptics: {},
    StatusBar: {
      style: 'DARK',
      backgroundColor: '#08090C'
    }
  }
};

export default config;
