import { defineConfig } from 'vitepress'

const SITE_URL = 'https://liberatti.github.io'
const SITE_TITLE = 'Liberatti'
const SITE_DESCRIPTION =
  'Portfólio de projetos open-source, ferramentas de engenharia e extensões.'

const jsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: SITE_TITLE,
      url: `${SITE_URL}/`,
      description: SITE_DESCRIPTION,
      inLanguage: 'pt-BR'
    },
    {
      '@type': 'Person',
      name: 'Gustavo Liberatti',
      url: `${SITE_URL}/`,
      sameAs: [
        'https://github.com/liberatti',
        'https://www.linkedin.com/in/gustavoliberatti/'
      ]
    }
  ]
})

function resolveCanonicalUrl(relativePath: string): string {
  const clean = relativePath
    .replace(/(^|\/)index\.md$/, '$1')
    .replace(/\.md$/, '')
  return clean ? `${SITE_URL}/${clean}` : `${SITE_URL}/`
}

export default defineConfig({
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  lang: 'pt-BR',
  cleanUrls: true,
  lastUpdated: true,

  sitemap: {
    hostname: SITE_URL,
    transformItems: (items) => [
      ...items,
      { url: 'nxguard/', changefreq: 'weekly', priority: 0.8 },
      { url: 'ipxa/', changefreq: 'weekly', priority: 0.8 }
    ]
  },

  head: [
    ['meta', { name: 'google-site-verification', content: 'LLhkyFmThhjOw4GsRmUomfeNg0bQkyuB3e0rt-XeME0' }],
    ['meta', { name: 'theme-color', content: '#3c8772' }],
    ['meta', { name: 'robots', content: 'index, follow' }],
    ['meta', { name: 'author', content: 'Gustavo Liberatti' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: SITE_TITLE }],
    ['meta', { property: 'og:locale', content: 'pt_BR' }],
    ['meta', { name: 'twitter:card', content: 'summary' }],
    ['script', { type: 'application/ld+json' }, jsonLd]
  ],

  transformPageData(pageData) {
    const canonicalUrl = resolveCanonicalUrl(pageData.relativePath)
    const pageTitle = pageData.title
      ? `${pageData.title} | ${SITE_TITLE}`
      : `${SITE_TITLE} — Portfólio & Projetos`
    const pageDescription = pageData.description || SITE_DESCRIPTION

    pageData.frontmatter.head ??= []
    pageData.frontmatter.head.push(
      ['link', { rel: 'canonical', href: canonicalUrl }],
      ['meta', { property: 'og:url', content: canonicalUrl }],
      ['meta', { property: 'og:title', content: pageTitle }],
      ['meta', { property: 'og:description', content: pageDescription }],
      ['meta', { name: 'twitter:title', content: pageTitle }],
      ['meta', { name: 'twitter:description', content: pageDescription }]
    )
  },

  themeConfig: {
    siteTitle: false,

    nav: [
      { text: 'Início', link: '/' },
      { text: 'Sobre', link: '/about' },
      { text: 'Privacidade', link: '/privacy' },
      { text: 'Termos', link: '/terms' }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/liberatti' },
      { icon: 'linkedin', link: 'https://www.linkedin.com/in/gustavoliberatti/' }
    ],

    footer: {
      message: '<a href="/terms">Termos de Uso</a> · <a href="/privacy">Política de Privacidade</a>',
      copyright: '© 2026 Liberatti'
    },

    docFooter: {
      prev: 'Anterior',
      next: 'Próximo'
    },

    outline: {
      label: 'Nesta página'
    }
  }
})
