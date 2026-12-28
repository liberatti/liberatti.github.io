import { defineConfig } from 'vitepress'

const SITE_URL = 'https://liberatti.github.io'
const SITE_TITLE = 'Liberatti'
const SITE_DESCRIPTION_EN =
  'Open-source portfolio, DevOps & infrastructure tools, integrations, and browser extensions by Gustavo Liberatti.'
const SITE_DESCRIPTION_PT =
  'Portfólio de projetos open-source, ferramentas de infraestrutura e DevOps, integrações e extensões por Gustavo Liberatti.'

const jsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: SITE_TITLE,
      url: `${SITE_URL}/`,
      description: SITE_DESCRIPTION_EN,
      inLanguage: ['en-US', 'pt-BR']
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
  description: SITE_DESCRIPTION_EN,
  cleanUrls: true,
  lastUpdated: true,

  sitemap: {
    hostname: SITE_URL,
    transformItems: (items) => [
      ...items,
      { url: 'nxguard/', changefreq: 'weekly', priority: 0.8 },
      { url: 'ipxa/', changefreq: 'weekly', priority: 0.8 },
      { url: 'linkon/', changefreq: 'weekly', priority: 0.8 }
    ]
  },

  head: [
    ['meta', { name: 'google-site-verification', content: 'LLhkyFmThhjOw4GsRmUomfeNg0bQkyuB3e0rt-XeME0' }],
    ['meta', { name: 'theme-color', content: '#3c8772' }],
    ['meta', { name: 'robots', content: 'index, follow' }],
    ['meta', { name: 'author', content: 'Gustavo Liberatti' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: SITE_TITLE }],
    ['meta', { name: 'twitter:card', content: 'summary' }],
    ['script', { type: 'application/ld+json' }, jsonLd]
  ],

  transformPageData(pageData) {
    const isPt = pageData.relativePath.startsWith('pt/')
    const canonicalUrl = resolveCanonicalUrl(pageData.relativePath)
    const defaultTitle = isPt
      ? `${SITE_TITLE} — Portfólio & Projetos`
      : `${SITE_TITLE} — Portfolio & Projects`
    const pageTitle = pageData.title
      ? `${pageData.title} | ${SITE_TITLE}`
      : defaultTitle
    const pageDescription =
      pageData.description || (isPt ? SITE_DESCRIPTION_PT : SITE_DESCRIPTION_EN)

    pageData.frontmatter.head ??= []
    pageData.frontmatter.head.push(
      ['link', { rel: 'canonical', href: canonicalUrl }],
      ['meta', { property: 'og:locale', content: isPt ? 'pt_BR' : 'en_US' }],
      ['meta', { property: 'og:url', content: canonicalUrl }],
      ['meta', { property: 'og:title', content: pageTitle }],
      ['meta', { property: 'og:description', content: pageDescription }],
      ['meta', { name: 'twitter:title', content: pageTitle }],
      ['meta', { name: 'twitter:description', content: pageDescription }]
    )
  },

  locales: {
    root: {
      label: 'English',
      lang: 'en-US',
      description: SITE_DESCRIPTION_EN,
      themeConfig: {
        nav: [
          { text: 'Home', link: '/' },
          { text: 'About', link: '/about' },
          { text: 'Privacy', link: '/privacy' },
          { text: 'Terms', link: '/terms' }
        ],
        footer: {
          message: '<a href="/terms">Terms of Use</a> · <a href="/privacy">Privacy Policy</a>',
          copyright: '© 2026 Liberatti'
        },
        docFooter: {
          prev: 'Previous',
          next: 'Next'
        },
        outline: {
          label: 'On this page'
        }
      }
    },
    pt: {
      label: 'Português',
      lang: 'pt-BR',
      link: '/pt/',
      description: SITE_DESCRIPTION_PT,
      themeConfig: {
        nav: [
          { text: 'Início', link: '/pt/' },
          { text: 'Sobre', link: '/pt/about' },
          { text: 'Privacidade', link: '/pt/privacy' },
          { text: 'Termos', link: '/pt/terms' }
        ],
        footer: {
          message: '<a href="/pt/terms">Termos de Uso</a> · <a href="/pt/privacy">Política de Privacidade</a>',
          copyright: '© 2026 Liberatti'
        },
        docFooter: {
          prev: 'Anterior',
          next: 'Próximo'
        },
        outline: {
          label: 'Nesta página'
        },
        langMenuLabel: 'Alterar idioma',
        returnToTopLabel: 'Voltar ao topo',
        darkModeSwitchLabel: 'Tema',
        lightModeSwitchTitle: 'Mudar para tema claro',
        darkModeSwitchTitle: 'Mudar para tema escuro'
      }
    }
  },

  themeConfig: {
    siteTitle: false,

    socialLinks: [
      { icon: 'github', link: 'https://github.com/liberatti' },
      { icon: 'linkedin', link: 'https://www.linkedin.com/in/gustavoliberatti/' }
    ]
  }
})
