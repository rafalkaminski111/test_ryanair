import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    baseUrl: 'https://www.ryanair.com',
    viewportWidth: 1920,
    viewportHeight: 1080,
  },
});
