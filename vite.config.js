import { resolve } from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vite';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  plugins: [
    {
      name: 'rewrite-routes',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.url === '/appbiblia' || req.url === '/appbiblia/') {
            req.url = '/appbiblia/index.html';
          }
          if (req.url === '/fofuras' || req.url === '/fofuras/') {
            req.url = '/fofuras/index.html';
          }
          if (req.url === '/la-priere-sacree' || req.url === '/la-priere-sacree/' || req.url === '/priere' || req.url === '/priere/') {
            req.url = '/la-priere-sacree/index.html';
          }
          if (req.url === '/ciganavisual' || req.url === '/ciganavisual/' || req.url === '/cigana' || req.url === '/cigana/') {
            req.url = '/ciganavisual/index.html';
          }
          if (req.url === '/white' || req.url === '/white/' || req.url === '/ciganavisual/white') {
            req.url = '/ciganavisual/white.html';
          }
          if (req.url === '/oficina' || req.url === '/oficina/') {
            req.url = '/sales/oficina.html';
          }
          if (req.url === '/oficina/white' || req.url === '/oficina/white.html') {
            req.url = '/sales/oficina-white.html';
          }
          if (req.url === '/tallernew' || req.url === '/tallernew/') {
            req.url = '/sales/tallernew.html';
          }
          if (req.url === '/tallernew/white' || req.url === '/tallernew/white.html') {
            req.url = '/sales/tallernew-white.html';
          }
          if (req.url === '/tallernewv2' || req.url === '/tallernewv2/') {
            req.url = '/sales/tallernewv2.html';
          }
          if (req.url === '/tallernewv2/white' || req.url === '/tallernewv2/white.html') {
            req.url = '/sales/tallernewv2-white.html';
          }
          if (req.url === '/backup.taller' || req.url === '/backup.taller/') {
            req.url = '/sales/backup-taller.html';
          }
          if (req.url === '/backup.taller/white' || req.url === '/backup.taller/white.html') {
            req.url = '/sales/backup-taller-white.html';
          }
          if (req.url === '/upsell' || req.url === '/upsell/') {
            req.url = '/upsell/index.html';
          }
          next();
        });
      },
    },
  ],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'quiz/index.html'),
        appbiblia: resolve(__dirname, 'appbiblia/index.html'),
        fofuras: resolve(__dirname, 'fofuras/index.html'),
        priere: resolve(__dirname, 'la-priere-sacree/index.html'),
        ciganavisual: resolve(__dirname, 'ciganavisual/index.html'),
        white: resolve(__dirname, 'ciganavisual/white.html'),
        oficina: resolve(__dirname, 'sales/oficina.html'),
        oficina_white: resolve(__dirname, 'sales/oficina-white.html'),
        tallernew: resolve(__dirname, 'sales/tallernew.html'),
        tallernew_white: resolve(__dirname, 'sales/tallernew-white.html'),
        tallernewv2: resolve(__dirname, 'sales/tallernewv2.html'),
        tallernewv2_white: resolve(__dirname, 'sales/tallernewv2-white.html'),
        backup_taller: resolve(__dirname, 'sales/backup-taller.html'),
        backup_taller_white: resolve(__dirname, 'sales/backup-taller-white.html'),
        upsell: resolve(__dirname, 'upsell/index.html'),
      },
    },
  },
});
