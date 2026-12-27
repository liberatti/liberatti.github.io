---
title: Sobre
description: Sobre Gustavo Liberatti — IT Infrastructure & DevOps Specialist, Core Expertise, Tech Stack e projetos open-source.
---

<script setup>
import { data as docker } from '../.vitepress/data/docker.data'
</script>

# Gustavo Liberatti

**IT Infrastructure & DevOps Specialist**

> Building resilient infrastructure, automating workflows, and securing systems.

<div class="badge-row">
  <a href="https://www.linkedin.com/in/gustavoliberatti/" target="_blank" rel="noreferrer">
    <img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square&logo=linkedin&logoColor=white" alt="LinkedIn" />
  </a>
  <a href="https://github.com/liberatti?tab=followers" target="_blank" rel="noreferrer">
    <img src="https://img.shields.io/github/followers/liberatti?style=flat-square&color=1F2328&label=Followers" alt="GitHub Followers" />
  </a>
  <a href="https://github.com/sponsors/liberatti" target="_blank" rel="noreferrer">
    <img src="https://img.shields.io/badge/Sponsor-♥-ea4aaa?style=flat-square&logo=github" alt="Sponsor" />
  </a>
  <a href="https://hub.docker.com/u/liberatti" target="_blank" rel="noreferrer" :title="`Total de ${docker.totalPulls.toLocaleString('pt-BR')} pulls no Docker Hub`">
    <img :src="docker.totalBadgeUrl" :alt="`Docker Pulls: ${docker.totalPullsFormatted}`" />
  </a>
</div>

---

### 💻 Core Expertise

- **Infrastructure & Cloud:** Linux Administration, Network Infrastructure, MikroTik, VPN Architecture (OpenVPN), VMware.
- **DevOps & CI/CD:** Docker, Jenkins, Ansible, GitHub Actions, Infrastructure-as-Code (IaC).
- **Development & Automation:** Python, Bash, Java, Git, Technical Documentation & System Integration.

---

### 🛠️ Tech Stack

`Infrastructure & Networking`

<div class="badge-row">
  <img src="https://img.shields.io/badge/Linux-FCC624?style=flat-square&logo=linux&logoColor=black" alt="Linux" />
  <img src="https://img.shields.io/badge/MikroTik-000000?style=flat-square&logo=mikrotik&logoColor=white" alt="MikroTik" />
  <img src="https://img.shields.io/badge/OpenVPN-EA7E20?style=flat-square&logo=openvpn&logoColor=white" alt="OpenVPN" />
  <img src="https://img.shields.io/badge/VMware-607078?style=flat-square&logo=vmware&logoColor=white" alt="VMware" />
</div>

`DevOps & Automation`

<div class="badge-row">
  <img src="https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white" alt="Docker" />
  <img src="https://img.shields.io/badge/Ansible-EE0000?style=flat-square&logo=ansible&logoColor=white" alt="Ansible" />
  <img src="https://img.shields.io/badge/Jenkins-D24939?style=flat-square&logo=jenkins&logoColor=white" alt="Jenkins" />
  <img src="https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white" alt="Git" />
</div>

`Scripting & Tools`

<div class="badge-row">
  <img src="https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white" alt="Python" />
  <img src="https://img.shields.io/badge/Bash-4EAA25?style=flat-square&logo=GNU%20Bash&logoColor=white" alt="Bash" />
  <img src="https://img.shields.io/badge/Java-ED8B00?style=flat-square&logo=java&logoColor=white" alt="Java" />
</div>

---

## Documentos Legais

Para atender aos requisitos de publicação na Chrome Web Store e de outros serviços, os documentos genéricos estão disponíveis em:

- [Política de Privacidade](/pt/privacy)
- [Termos de Uso](/pt/terms)

<style scoped>
.badge-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin: 10px 0 18px;
}

.badge-row a {
  display: inline-flex;
  line-height: 1;
}

.badge-row img {
  display: block;
  margin: 0;
  border-radius: 3px;
}
</style>
