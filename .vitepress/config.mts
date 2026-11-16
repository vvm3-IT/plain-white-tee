import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Quiet Reps',
  description: 'IS117 T-shirt project record: one plain white tee for lifters who train consistently.',
  base: '/plain-white-tee/',
  cleanUrls: true,
  lastUpdated: true,
  srcExclude: ['node_modules/**'],
  // README.md is copied from the Brand Studio template and links to files
  // that live in the is117-brand-studio repo, not this one.
  ignoreDeadLinks: true,
  themeConfig: {
    nav: [
      { text: 'Project record', link: '/project-process' },
      { text: 'Brand Studio README', link: '/README' },
      { text: 'Prototype repo', link: 'https://github.com/vvm3-IT/is117-brand-studio' }
    ],
    sidebar: [
      {
        text: 'Quiet Reps',
        items: [
          { text: 'Overview', link: '/' },
          { text: 'Project record', link: '/project-process' },
          { text: 'Brand Studio README', link: '/README' }
        ]
      },
      {
        text: 'Feedback issues',
        items: [
          { text: '#1 Research review', link: 'https://github.com/vvm3-IT/plain-white-tee/issues/1' },
          { text: '#2 Plan review (S2)', link: 'https://github.com/vvm3-IT/plain-white-tee/issues/2' }
        ]
      }
    ],
    outline: { level: [2, 3] },
    search: { provider: 'local' },
    socialLinks: [{ icon: 'github', link: 'https://github.com/vvm3-IT/plain-white-tee' }],
    editLink: {
      pattern: 'https://github.com/vvm3-IT/plain-white-tee/edit/main/:path',
      text: 'Edit this page on GitHub'
    },
    footer: { message: 'IS117 T-shirt project · fictional $28 demo price · no real orders or payments' }
  }
})
