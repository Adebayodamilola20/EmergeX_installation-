export default {
  logo: <span className="site-logo">EmergeX Code</span>,
  project: {
    link: 'https://github.com/adebayodamilola20/emergex-code',
  },
  docsRepositoryBase: 'https://github.com/adebayodamilola20/emergex-code/tree/main/apps/docs',
  useNextSeoProps() {
    return {
      titleTemplate: '%s – EmergeX Code'
    }
  },
  toc: {
    float: true,
    title: "On this page"
  },
  nextThemes: {
    defaultTheme: 'dark',
  },
  sidebar: {
    defaultMenuCollapseLevel: 2,
    toggleButton: true
  }
}
