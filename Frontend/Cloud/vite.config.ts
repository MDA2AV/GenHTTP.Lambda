import { defineConfig } from 'vite';

import { bundle } from '../Kit/vite';

const base = bundle({ root: import.meta.dirname, base: '/', outDir: '../../Hosts/Cloud/bundle', social: true });

// served by the component below /, from the folder it is built into
export default defineConfig((env) => {
  const config = base(env);

  return {
    ...config,
    server: {
      ...config.server,
      proxy: {
        ...config.server?.proxy,
        '/stats': { target: process.env.LAMBDA_API ?? 'http://localhost:8080', changeOrigin: true },
      },
    },
  };
});
