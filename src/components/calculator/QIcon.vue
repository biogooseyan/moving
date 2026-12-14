<template>
  <span class="calc-icon" :style="styleObj" aria-hidden="true">
    <svg :viewBox="viewBox" xmlns="http://www.w3.org/2000/svg">
      <path :d="path" />
    </svg>
  </span>
</template>

<script setup>
import { computed } from 'vue'
import GLYPHS from './glyphs.js'

const props = defineProps({
  name: { type: String, required: true },
  size: { type: [Number, String], default: 22 },
  color: { type: String, default: 'currentColor' }
})

// Accept both the kebab-case names used in inventoryConfig icons
// (e.g. "bed-double" / "washing-machine") and camelCase keys.
const toKebab = (value) => String(value || '').replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()

const path = computed(() => {
  const raw = GLYPHS[props.name] || GLYPHS[toKebab(props.name)] || GLYPHS.box
  // Glyph sources may store either a bare path or a full <path d="…"> wrapper.
  const match = raw.match(/d="([^"]+)"/)
  return match ? match[1] : raw
})

// Material Symbols are authored on a 960 grid, older paths on 24.
const viewBox = computed(() => (/\d{3,}/.test(path.value) ? '0 -960 960 960' : '0 0 24 24'))

const sizePx = computed(() =>
  typeof props.size === 'number' ? `${props.size}px` : props.size
)

const styleObj = computed(() => ({
  width: sizePx.value,
  height: sizePx.value,
  color: props.color
}))
</script>

<style scoped>
.calc-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  line-height: 1;
}

.calc-icon svg {
  width: 100%;
  height: 100%;
  fill: currentColor;
  display: block;
}
</style>
