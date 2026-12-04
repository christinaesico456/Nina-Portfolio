<template>
  <!-- Two bands stacked in the same spot and tilted opposite ways, so they cross in a clean X at the centre -->
  <div class="marquee" aria-hidden="true">
    <div class="band band-b">
      <div class="track reverse">
        <template v-for="n in 4" :key="'b' + n">
          <span v-for="word in skills" :key="word + n" class="item">
            {{ word }}<span class="dot" />
          </span>
        </template>
      </div>
    </div>
    <div class="band band-a">
      <div class="track">
        <template v-for="n in 4" :key="'a' + n">
          <span v-for="word in words" :key="word + n" class="item">
            {{ word }}<Icon name="spark" :size="26" class="mx-6 md:mx-10" />
          </span>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup>
import { portfolioData as data } from '../../data/portfolio.js'
import Icon from './Icon.vue'

const words = data.about.interests
const skills = Object.values(data.skills).flat().slice(0, 12)
</script>

<style scoped>
.marquee {
  display: grid;
  place-items: center;
  overflow: hidden;
  padding: clamp(4rem, 8vw, 6.5rem) 0;
}
.band {
  grid-area: 1 / 1;
  /* wider than the screen so the band ends never show */
  width: 130%;
  white-space: nowrap;
  overflow: hidden;
  padding: 1rem 0;
}
.band-a {
  background: linear-gradient(90deg, #ffbf5e, #ff9a66 35%, #f2583e 65%, #b597ff);
  color: #1d1618;
  transform: rotate(-2.5deg);
  box-shadow: 0 18px 50px -24px rgba(242, 88, 62, 0.45);
  z-index: 2;
}
.band-b {
  background: #1d1618;
  color: #f7f1e9;
  transform: rotate(2.5deg);
}
.track {
  display: inline-flex;
  align-items: center;
  animation: scroll 40s linear infinite;
}
.track.reverse {
  animation-direction: reverse;
  animation-duration: 48s;
}
.item {
  display: inline-flex;
  align-items: center;
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(1.5rem, 3.4vw, 2.75rem);
  letter-spacing: -0.03em;
  line-height: 1.2;
}
.band-b .item {
  font-family: var(--font-serif);
  font-style: italic;
  font-weight: 400;
  font-size: clamp(1.4rem, 3vw, 2.4rem);
}
.dot {
  width: 0.45rem;
  height: 0.45rem;
  border-radius: 999px;
  background: #ff9a66;
  margin: 0 1.75rem;
}
@keyframes scroll {
  to { transform: translateX(-50%); }
}
</style>
