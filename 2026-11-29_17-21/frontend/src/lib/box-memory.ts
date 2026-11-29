import { ref } from 'vue';
import { api } from '../api/client';

// Load only when the form opens; failure leaves the text field usable.
export function useBoxMemory(box: string) {
  const values = ref<string[]>([]);
  async function load() {
    try { values.value = (await api.get<Record<string, string[]>>('/suggestions', { box }))[box] ?? []; }
    catch { values.value = []; }
  }
  return { values, load };
}
