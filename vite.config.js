import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// No GitHub Pages o site fica em /<nome-do-repositório>/. Se o repositório mudar de nome, troque aqui.
const PAGES_BASE = '/projeto-social-psicologia/';

export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? PAGES_BASE : '/',
  plugins: [react()],
  server: { port: 5173 },
}));
