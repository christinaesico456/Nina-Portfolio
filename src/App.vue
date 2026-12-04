<template>
  <div class="grain" aria-hidden="true" />
  <CustomCursor />

  <SplashScreen v-if="!splashGone" @reveal="ready = true" @done="splashGone = true" />

  <template v-if="ready">
    <Navbar />
    <main>
      <Hero />
      <Marquee />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Contact />
    </main>
    <Footer />
  </template>
</template>

<script setup>
import { ref } from 'vue'
import SplashScreen from './components/common/SplashScreen.vue'
import CustomCursor from './components/common/CustomCursor.vue'
import Navbar from './components/common/Navbar.vue'
import Marquee from './components/common/Marquee.vue'
import Footer from './components/common/Footer.vue'
import Hero from './components/sections/Hero.vue'
import About from './components/sections/About.vue'
import Skills from './components/sections/Skills.vue'
import Projects from './components/sections/Projects.vue'
import Education from './components/sections/Education.vue'
import Contact from './components/sections/Contact.vue'

const ready = ref(false)
const splashGone = ref(false)
</script>
