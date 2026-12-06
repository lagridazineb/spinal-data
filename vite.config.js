import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// assetsInlineLimit: 0 -> les polices restent des fichiers (compatible avec la politique de sécurité CSP)
export default defineConfig({ plugins: [react()], build: { assetsInlineLimit: 0 } });
