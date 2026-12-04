<template>
  <div class="mb-14 md:mb-20 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
    <div>
      <span v-reveal class="eyebrow">({{ index }}) {{ eyebrow }}</span>
      <h2 v-reveal="80" class="mt-5 text-[clamp(2.6rem,6.5vw,5.5rem)] font-semibold leading-[0.95]">
        <slot />
      </h2>
    </div>
    <p v-if="$slots.aside" v-reveal="160" class="max-w-sm text-mute leading-relaxed md:text-right">
      <slot name="aside" />
    </p>
  </div>
</template>

<script setup>
defineProps({
  index: { type: String, required: true },
  eyebrow: { type: String, required: true },
})
</script>
