<template>
  <section id="skills" class="section">
    <SectionHeading index="02" eyebrow="Toolkit">
      Tools of the<br /><span class="serif-accent text-aurora">trade.</span>
      <template #aside>
        {{ total }} technologies I use to design, build and ship — grouped so they're easy to scan.
      </template>
    </SectionHeading>

    <div class="border-b border-ink/10">
      <div
        v-for="(group, gi) in groups"
        :key="group.name"
        v-reveal="gi * 80"
        class="row grid grid-cols-1 gap-6 border-t border-ink/10 py-8 md:grid-cols-12 md:gap-10 md:py-10"
      >
        <!-- category -->
        <div class="md:col-span-4 flex items-baseline gap-4">
          <span class="font-mono text-xs text-dim">0{{ gi + 1 }}</span>
          <div>
            <h3 class="text-2xl md:text-3xl font-semibold tracking-tight leading-tight">{{ group.name }}</h3>
            <p class="mt-1 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-dim">{{ group.items.length }} tools</p>
          </div>
        </div>

        <!-- skills -->
        <ul class="md:col-span-8 flex flex-wrap content-start gap-2.5">
          <li v-for="skill in group.items" :key="skill.name" class="skill">
            <img
              v-if="skill.logo && !broken[skill.name]"
              :src="skill.logo"
              alt=""
              class="h-5 w-5 object-contain"
              loading="lazy"
              @error="broken[skill.name] = true"
            />
            <span v-else class="dot" :style="{ background: group.color }" />
            {{ skill.name }}
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup>
import { reactive } from 'vue'
import { portfolioData as data } from '../../data/portfolio.js'
import SectionHeading from '../common/SectionHeading.vue'

const cdn = (path) => `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${path}.svg`
const logos = {
  Python: cdn('python/python-original'),
  Java: cdn('java/java-original'),
  JavaScript: cdn('javascript/javascript-original'),
  SQL: cdn('azuresqldatabase/azuresqldatabase-original'),
  HTML: cdn('html5/html5-original'),
  CSS: cdn('css3/css3-original'),
  'Tailwind CSS': cdn('tailwindcss/tailwindcss-original'),
  'Vue.js': cdn('vuejs/vuejs-original'),
  React: cdn('react/react-original'),
  Django: cdn('django/django-plain'),
  Flask: cdn('flask/flask-original'),
  Vite: cdn('vitejs/vitejs-original'),
  'Git & GitHub': cdn('git/git-original'),
  'Visual Studio': cdn('visualstudio/visualstudio-original'),
  'MySQL Workbench': cdn('mysql/mysql-original'),
  Firebase: cdn('firebase/firebase-original'),
  Vercel: cdn('vercel/vercel-original'),
  Figma: cdn('figma/figma-original'),
  Canva: cdn('canva/canva-original'),
}

const colors = ['#ff9a66', '#f2583e', '#b597ff', '#ffbf5e']
const groups = Object.entries(data.skills).map(([name, list], i) => ({
  name,
  color: colors[i % colors.length],
  items: list.map((s) => ({ name: s, logo: logos[s] })),
}))
const total = groups.reduce((n, g) => n + g.items.length, 0)
const broken = reactive({})
</script>

<style scoped>
.skill {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.6rem 1.05rem 0.6rem 0.8rem;
  border-radius: 999px;
  background: var(--color-paper-2);
  border: 1px solid var(--line);
  font-size: 0.98rem;
  font-weight: 500;
  letter-spacing: -0.01em;
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease, box-shadow 0.3s ease;
}
.skill:hover {
  transform: translateY(-3px);
  border-color: rgba(242, 88, 62, 0.35);
  box-shadow: 0 12px 24px -14px rgba(110, 60, 30, 0.4);
}
.dot {
  width: 0.55rem;
  height: 0.55rem;
  margin: 0 0.2rem;
  border-radius: 999px;
}

.row h3 {
  transition: color 0.3s ease;
}
.row:hover h3 {
  color: var(--color-coral);
}
</style>
