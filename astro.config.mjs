import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import review from './src/data/location-review.json' with {type:'json'};

export default defineConfig({
  site: 'https://www.zioncreative.co',
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !review.redirects[new URL(page).pathname.replace(/\/$/,'')] && !/\/(404|sample|onboarding|consultation)\/?$/.test(page) })],
});
