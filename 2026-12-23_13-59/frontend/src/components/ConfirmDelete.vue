<script setup lang="ts">
// Two-step delete without a browser dialog (legacy partial confirm-delete).
import { ref } from 'vue';
import Icon from './Icon.vue';

withDefaults(defineProps<{ question: string; label?: string; busy?: boolean; yesText?: string; summaryIcon?: boolean; summaryClass?: string }>(), { label: 'حذف', yesText: 'بله، حذف شود', summaryIcon: true, summaryClass: '' });
const emit = defineEmits<{ confirm: [] }>();
const box = ref<HTMLDetailsElement | null>(null);
function yes() {
  if (box.value) box.value.open = false;
  emit('confirm');
}
</script>

<template>
  <details ref="box" class="confirm" @keydown.esc="box && (box.open = false)">
    <summary class="btn btn-sm" :class="[summaryIcon ? 'btn-ghost btn-quiet-danger' : '', summaryClass]"><Icon v-if="summaryIcon" name="trash" /><span>{{ label }}</span></summary>
    <form class="confirm-pop" @submit.prevent="yes">
      <p>{{ question }}</p>
      <button class="btn btn-sm btn-danger" type="submit" :disabled="busy">{{ yesText }}</button>
    </form>
  </details>
</template>
