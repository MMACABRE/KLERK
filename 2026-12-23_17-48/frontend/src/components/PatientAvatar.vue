<script setup lang="ts">
import { ref, watch } from 'vue';
import { initialsOf } from '../lib/fmt';

const props = withDefaults(defineProps<{ code: string; firstName: string; lastName: string; hasPhoto?: boolean; size?: 'sm' | 'md' }>(), { size: 'sm' });
const failed = ref(false);
watch(() => props.code, () => { failed.value = false; });
const photo = (code: string) => `/api/v1/patients/${encodeURIComponent(code)}/photo`;
</script>

<template>
  <img v-if="hasPhoto && !failed" class="avatar avatar-photo" :class="{ 'avatar-sm': props.size !== 'md' }" :src="photo(code)" :alt="`عکس ${firstName} ${lastName}`" width="40" height="40" loading="lazy" @error="failed = true">
  <span v-else class="avatar" :class="{ 'avatar-sm': props.size !== 'md' }">{{ initialsOf(firstName, lastName) }}</span>
</template>
