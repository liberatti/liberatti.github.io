<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import { data as docker } from '../data/docker.data'

const { lang } = useData()
const isPt = computed(() => lang.value.startsWith('pt'))

const copy = computed(() =>
  isPt.value
    ? {
        projectsEyebrow: 'Open Source',
        projectsTitle: 'Projetos em Destaque',
        stackEyebrow: 'Ferramentas',
        stackTitle: 'Tech Stack',
        docsLabel: 'Documentação',
        repoLabel: 'Repositório',
        totalPullsTitle: (n: number) =>
          `Total de ${n.toLocaleString('pt-BR')} pulls no Docker Hub`,
        repoPullsTitle: (n: number) =>
          `${n.toLocaleString('pt-BR')} pulls no Docker Hub`
      }
    : {
        projectsEyebrow: 'Open Source',
        projectsTitle: 'Featured Projects',
        stackEyebrow: 'Tools',
        stackTitle: 'Tech Stack',
        docsLabel: 'Documentation',
        repoLabel: 'Repository',
        totalPullsTitle: (n: number) =>
          `Total of ${n.toLocaleString('en-US')} pulls on Docker Hub`,
        repoPullsTitle: (n: number) =>
          `${n.toLocaleString('en-US')} pulls on Docker Hub`
      }
)

interface ProjectMeta {
  name: string
  category: string
  description: string
  url: string
  linkType: 'docs' | 'repo'
}

const projectMetas: ProjectMeta[] = [
  {
    name: 'nxguard',
    category: 'API Gateway',
    description:
      'High-performance, secure API Gateway and Reverse Proxy powered by Nginx, OpenResty, and ModSecurity.',
    url: 'https://liberatti.github.io/nxguard',
    linkType: 'docs'
  },
  {
    name: 'ipxa',
    category: 'Network Intelligence',
    description:
      'IP reputation queries, GeoIP lookups, and Real-time Blackhole Lists (RBL) network intelligence monitoring.',
    url: 'https://liberatti.github.io/ipxa',
    linkType: 'docs'
  },
  {
    name: 'mt5bridge',
    category: 'Trading REST API',
    description:
      'Headless Docker container designed to run MetaTrader 5 (MT5), exposing all official methods through a REST API.',
    url: 'https://github.com/liberatti/mt5bridge',
    linkType: 'repo'
  },
  {
    name: 'linkon',
    category: 'WireGuard Ingress',
    description:
      'Fast, secure public ingress and automated routing for WireGuard® endpoints.',
    url: 'https://liberatti.github.io/linkon/',
    linkType: 'docs'
  }
]

const projects = computed(() => {
  const repoMap = new Map(docker.repos.map((r) => [r.name, r]))
  return projectMetas.map((meta) => {
    const stats = repoMap.get(meta.name)
    return {
      ...meta,
      linkLabel:
        meta.linkType === 'docs' ? copy.value.docsLabel : copy.value.repoLabel,
      pulls: stats?.pulls ?? 0,
      pullsFormatted: stats?.pullsFormatted ?? '0',
      dockerHubUrl: stats?.dockerHubUrl ?? `https://hub.docker.com/r/liberatti/${meta.name}`,
      badgeUrl:
        stats?.badgeUrl ??
        `https://img.shields.io/docker/pulls/liberatti/${meta.name}?style=flat-square&logo=docker&logoColor=white&color=2496ED&label=Docker%20Pulls`
    }
  })
})

const stackGroups = [
  {
    label: 'Infrastructure & Networking',
    badges: [
      {
        alt: 'Linux',
        src: 'https://img.shields.io/badge/Linux-FCC624?style=flat-square&logo=linux&logoColor=black'
      },
      {
        alt: 'MikroTik',
        src: 'https://img.shields.io/badge/MikroTik-000000?style=flat-square&logo=mikrotik&logoColor=white'
      },
      {
        alt: 'OpenVPN',
        src: 'https://img.shields.io/badge/OpenVPN-EA7E20?style=flat-square&logo=openvpn&logoColor=white'
      },
      {
        alt: 'VMware',
        src: 'https://img.shields.io/badge/VMware-607078?style=flat-square&logo=vmware&logoColor=white'
      }
    ]
  },
  {
    label: 'DevOps & Automation',
    badges: [
      {
        alt: 'Docker',
        src: 'https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white'
      },
      {
        alt: 'Ansible',
        src: 'https://img.shields.io/badge/Ansible-EE0000?style=flat-square&logo=ansible&logoColor=white'
      },
      {
        alt: 'Jenkins',
        src: 'https://img.shields.io/badge/Jenkins-D24939?style=flat-square&logo=jenkins&logoColor=white'
      },
      {
        alt: 'Git',
        src: 'https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white'
      }
    ]
  },
  {
    label: 'Scripting & Tools',
    badges: [
      {
        alt: 'Python',
        src: 'https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white'
      },
      {
        alt: 'Bash',
        src: 'https://img.shields.io/badge/Bash-4EAA25?style=flat-square&logo=GNU%20Bash&logoColor=white'
      },
      {
        alt: 'Java',
        src: 'https://img.shields.io/badge/Java-ED8B00?style=flat-square&logo=java&logoColor=white'
      }
    ]
  }
]
</script>

<template>
  <div class="home-shell">
    <!-- Hero -->
    <section class="hero">
      <div class="hero-glow" aria-hidden="true"></div>
      <div class="hero-inner">
        <div class="role-pill">
          <span class="role-dot" aria-hidden="true"></span>
          <span>IT Infrastructure &amp; DevOps Specialist</span>
        </div>

        <h1 class="hero-title">Gustavo Liberatti</h1>

        <p class="hero-tagline">
          Building resilient infrastructure, automating workflows, and securing systems.
        </p>

        <div class="hero-actions">
          <a
            class="btn btn-primary"
            href="https://github.com/liberatti"
            target="_blank"
            rel="noreferrer"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55v-1.94c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.98 10.98 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
            </svg>
            <span>GitHub</span>
          </a>

          <a
            class="btn btn-secondary"
            href="https://www.linkedin.com/in/gustavoliberatti/"
            target="_blank"
            rel="noreferrer"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
            </svg>
            <span>LinkedIn</span>
          </a>

          <a
            class="btn btn-secondary"
            href="https://hub.docker.com/u/liberatti"
            target="_blank"
            rel="noreferrer"
            :title="copy.totalPullsTitle(docker.totalPulls)"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M13.98 11.08h2.12v-1.9h-2.12v1.9zm-2.55 0h2.12v-1.9h-2.12v1.9zm-2.55 0H11v-1.9H8.88v1.9zm-2.55 0h2.12v-1.9H6.33v1.9zm5.1-2.32h2.12v-1.9h-2.12v1.9zm-2.55 0H11v-1.9H8.88v1.9zm-2.55 0h2.12v-1.9H6.33v1.9zm5.1-2.33h2.12V4.52h-2.12v1.91zm10.45 4.86c-.5-.34-1.66-.46-2.55-.29-.11-.81-.57-1.52-1.4-2.14l-.48-.32-.32.48c-.41.63-.61 1.54-.55 2.43.03.32.12.88.42 1.38-.58.32-1.53.45-2.25.44H2.15l-.06.34c-.16 1.07-.03 2.15.38 3.13.48 1.15 1.21 2 2.17 2.55 1.09.62 2.45.95 3.92.95 1.19 0 2.4-.15 3.55-.47a10.4 10.4 0 0 0 3.31-1.58 9.2 9.2 0 0 0 2.66-2.96c.35-.6.63-1.26.86-1.96h.27c1.08 0 1.97-.36 2.58-1.03.3-.32.51-.71.63-1.13l.09-.33-.71-.39z" />
            </svg>
            <span>Docker Hub</span>
            <span class="btn-metric">{{ docker.totalPullsFormatted }}</span>
          </a>

          <a
            class="btn btn-sponsor"
            href="https://github.com/sponsors/liberatti"
            target="_blank"
            rel="noreferrer"
          >
            <span class="heart" aria-hidden="true">♥</span>
            <span>Sponsor</span>
          </a>
        </div>
      </div>
    </section>

    <!-- Open-Source Projects -->
    <section class="section">
      <div class="section-header">
        <div>
          <span class="section-eyebrow">{{ copy.projectsEyebrow }}</span>
          <h2 class="section-title">{{ copy.projectsTitle }}</h2>
        </div>
      </div>

      <div class="projects-grid">
        <article v-for="project in projects" :key="project.name" class="project-card">
          <div class="project-top">
            <h3 class="project-name">{{ project.name }}</h3>
            <span class="project-category">{{ project.category }}</span>
          </div>

          <p class="project-desc">{{ project.description }}</p>

          <div class="project-footer">
            <a
              class="docker-badge-link"
              :href="project.dockerHubUrl"
              target="_blank"
              rel="noreferrer"
              :title="copy.repoPullsTitle(project.pulls)"
            >
              <img :src="project.badgeUrl" :alt="`${project.name} Docker Pulls`" />
            </a>

            <a
              class="project-link"
              :href="project.url"
              target="_blank"
              rel="noreferrer"
            >
              <span>{{ project.linkLabel }}</span>
              <span class="arrow" aria-hidden="true">→</span>
            </a>
          </div>
        </article>
      </div>
    </section>

    <!-- Tech Stack -->
    <section class="section">
      <div class="section-header">
        <div>
          <span class="section-eyebrow">{{ copy.stackEyebrow }}</span>
          <h2 class="section-title">{{ copy.stackTitle }}</h2>
        </div>
      </div>

      <div class="stack-panel">
        <div v-for="group in stackGroups" :key="group.label" class="stack-group">
          <span class="stack-label">{{ group.label }}</span>
          <div class="stack-badges">
            <img
              v-for="badge in group.badges"
              :key="badge.alt"
              :src="badge.src"
              :alt="badge.alt"
            />
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home-shell {
  max-width: 1120px;
  margin: 0 auto;
  padding: 0 24px 56px;
}

/* Hero */
.hero {
  position: relative;
  padding: 48px 0 24px;
  text-align: center;
}

.hero-glow {
  position: absolute;
  inset: -24px 50% auto;
  transform: translateX(-50%);
  width: min(640px, 95vw);
  height: 240px;
  background: radial-gradient(
    ellipse at center,
    var(--vp-c-brand-soft) 0%,
    transparent 72%
  );
  pointer-events: none;
  z-index: 0;
}

.hero-inner {
  position: relative;
  z-index: 1;
  max-width: 720px;
  margin: 0 auto;
}

.role-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 14px;
  border-radius: 999px;
  background: var(--vp-c-brand-soft);
  border: 1px solid color-mix(in srgb, var(--vp-c-brand-1) 24%, transparent);
  color: var(--vp-c-brand-1);
  font-size: 0.84rem;
  font-weight: 600;
  letter-spacing: 0.01em;
  margin-bottom: 16px;
}

.role-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--vp-c-brand-1);
}

.hero-title {
  margin: 0;
  font-size: clamp(2.25rem, 5vw, 3.35rem);
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: -0.03em;
  color: var(--vp-c-text-1);
}

.hero-tagline {
  margin: 14px auto 0;
  max-width: 560px;
  font-size: clamp(1rem, 1.8vw, 1.15rem);
  line-height: 1.55;
  color: var(--vp-c-text-2);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 24px;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 40px;
  padding: 0 18px;
  border-radius: 999px;
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
  transition: transform 0.18s ease, background-color 0.18s ease, border-color 0.18s ease, color 0.18s ease;
}

.btn:hover {
  transform: translateY(-1px);
}

.btn-primary {
  background: var(--vp-c-brand-1);
  color: #ffffff;
  border: 1px solid transparent;
}

.btn-primary:hover {
  background: var(--vp-c-brand-2);
  color: #ffffff;
}

.btn-secondary {
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  border: 1px solid var(--vp-c-divider);
}

.btn-secondary:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.btn-sponsor {
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  border: 1px solid var(--vp-c-divider);
}

.btn-sponsor .heart {
  color: #ea4aaa;
}

.btn-sponsor:hover {
  border-color: #ea4aaa;
  color: #ea4aaa;
}

.btn-metric {
  font-size: 0.78rem;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 999px;
  background: rgba(36, 150, 237, 0.14);
  color: #2496ed;
  line-height: 1.3;
}

/* Sections */
.section {
  margin-top: 40px;
}

.hero + .section {
  margin-top: 24px;
}

.section-header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 18px;
}

.section-eyebrow {
  display: block;
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--vp-c-brand-1);
  margin-bottom: 4px;
}

.section-title {
  margin: 0;
  font-size: 1.55rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--vp-c-text-1);
  line-height: 1.25;
}

/* Projects Grid */
.projects-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.project-card {
  display: flex;
  flex-direction: column;
  padding: 20px 22px;
  border-radius: 14px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  transition: border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
}

.project-card:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-2px);
  box-shadow: 0 10px 28px -14px rgba(0, 0, 0, 0.22);
}

.project-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 8px;
}

.project-name {
  margin: 0;
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
  letter-spacing: -0.01em;
}

.project-category {
  font-size: 0.74rem;
  font-weight: 600;
  padding: 3px 9px;
  border-radius: 999px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-2);
  white-space: nowrap;
}

.project-desc {
  margin: 0 0 16px;
  font-size: 0.92rem;
  line-height: 1.55;
  color: var(--vp-c-text-2);
}

.project-footer {
  margin-top: auto;
  padding-top: 14px;
  border-top: 1px solid var(--vp-c-divider);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.docker-badge-link {
  display: inline-flex;
  line-height: 1;
}

.docker-badge-link img {
  display: block;
  border-radius: 3px;
}

.project-link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.project-link .arrow {
  transition: transform 0.18s ease;
}

.project-link:hover .arrow {
  transform: translateX(3px);
}

/* Tech Stack */
.stack-panel {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  padding: 22px 24px;
  border-radius: 14px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
}

.stack-group {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.stack-group + .stack-group {
  padding-left: 24px;
  border-left: 1px solid var(--vp-c-divider);
}

.stack-label {
  font-family: var(--vp-font-family-mono);
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--vp-c-text-2);
  letter-spacing: 0.02em;
}

.stack-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.stack-badges img {
  display: block;
  border-radius: 3px;
  transition: transform 0.15s ease;
}

.stack-badges img:hover {
  transform: translateY(-1px);
}

@media (max-width: 900px) {
  .stack-panel {
    grid-template-columns: 1fr;
    gap: 18px;
  }

  .stack-group + .stack-group {
    padding-left: 0;
    padding-top: 18px;
    border-left: none;
    border-top: 1px solid var(--vp-c-divider);
  }
}

@media (max-width: 768px) {
  .hero {
    padding: 36px 0 20px;
  }

  .projects-grid {
    grid-template-columns: 1fr;
  }

  .section {
    margin-top: 32px;
  }
}
</style>
