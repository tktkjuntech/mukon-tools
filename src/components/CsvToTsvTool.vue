<template>
  <div>
    <h1 class="title">{{ title }}</h1>
    
    <div class="io io-horizontal">
      <textarea 
        v-model="inputText" 
        :placeholder="inputPlaceholder"
      />
      <div class="arrow-container">
        <div class="arrow">→</div>
      </div>
      <textarea 
        :value="outputText" 
        readonly 
        :placeholder="outputPlaceholder"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const inputText = ref('')

const title = 'CSV→TSV'
const inputPlaceholder = 'CSVデータを入力してください...'
const outputPlaceholder = 'TSV形式で表示されます'

const outputText = computed(() => {
  return processInput(inputText.value)
})

function processInput(input: string): string {
  let out = ''
  let inQuotes = false
  for (const ch of input) {
    if (ch === '"') inQuotes = !inQuotes
    if (ch === ',' && !inQuotes) {
      out += '\t'
    } else if (ch === '\r') {
      // skip CR
    } else {
      out += ch
    }
  }
  return out
}
</script>
