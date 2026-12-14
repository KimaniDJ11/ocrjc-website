import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const owner = process.env.GITHUB_REPOSITORY_OWNER;
const repo = process.env.GITHUB_REPOSITORY?.split('/')[1];
const pages = process.env.GITHUB_PAGES === 'true' && owner && repo;
const root = pages ? `/${repo}` : '';
const redirects = Object.fromEntries([
  ['/about-us', '/about'],
  ['/mission-vision', '/about'],
  ['/our-team', '/team'],
  ['/board-of-trustees', '/team'],
  ['/contact-us', '/contact'],
  ['/news-and-updates', '/news'],
  ['/news-archives', '/news#archive'],
  ['/employment-opportunities', '/news#employment'],
  ['/court-diversion', '/programs/court-diversion'],
  ['/tamarack-treatment-focused-diversion', '/programs/tamarack'],
  ['/pretrial-services', '/programs/pretrial-services'],
  ['/victim-services', '/programs/victim-services'],
  ['/community-re-entry', '/programs/community-reentry'],
  ['/transitional-housing-program', '/programs/community-reentry'],
  ['/youth-services', '/programs/youth-services'],
  ['/youth-court-diversion', '/programs/youth-services'],
  ['/safe-driver-signup', '/programs/safe-driver'],
  ['/safe-driver-reinstatement', '/programs/safe-driver'],
  ['/driving-with-license-suspended-dls', '/programs/safe-driver'],
].map(([from, to]) => [from, `${root}${to}`]));

export default defineConfig({
  site: pages ? `https://${owner}.github.io` : 'https://ocrjvt.org',
  base: pages ? `/${repo}` : '/',
  output: 'static',
  // Keep links in referral letters and printed flyers working after migration.
  redirects,
  vite: {
    plugins: [tailwindcss()],
  },
});
