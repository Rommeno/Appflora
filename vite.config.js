import { defineConfig } from 'vite';

export default defineConfig({
  // Caminhos relativos para o build funcionar no GitHub Pages (utilizador.github.io/repositorio/).
  base: './',
  server: {
    host: '0.0.0.0',
  },
});