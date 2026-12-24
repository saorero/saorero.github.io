// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// One setting for the public address: switch to a custom domain by setting SITE_URL.
const site = process.env.SITE_URL || 'https://saorero.github.io';

export default defineConfig({
  site,
  integrations: [sitemap()],
  build: { format: 'directory' },
  security: {
    // Astro hashes every script and style it emits and writes a CSP <meta> tag per page.
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self' https://api.web3forms.com",
        "form-action 'self' https://api.web3forms.com",
        "base-uri 'self'",
        "object-src 'none'",
      ],
    },
  },
});
