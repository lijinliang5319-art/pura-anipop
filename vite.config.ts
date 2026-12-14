import { defineConfig } from 'vite';
import os from 'node:os';

function detectLanIp(): string {
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    if (/loopback|vethernet|wsl|docker|virtual|mihomo|bluetooth/i.test(name)) continue;
    for (const net of nets[name] ?? []) {
      if (net.family === 'IPv4' && !net.internal && !net.address.startsWith('169.254.')) {
        return net.address;
      }
    }
  }
  return 'localhost';
}

export default defineConfig({
  base: './',
  server: {
    host: '0.0.0.0',
    port: 5173,
  },
  define: {
    __LAN_IP__: JSON.stringify(detectLanIp()),
  },
});
