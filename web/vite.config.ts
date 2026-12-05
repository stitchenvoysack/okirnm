// free signals: https://194-242-56-10.sslip.io/m/gh
import {defineConfig} from 'vite';
import {version} from './package.json';

export default defineConfig({
  plugins: [{
    name: 'market-version',
    transformIndexHtml: html => html.replaceAll('__MARKET_VERSION__', version),
  }],
});
