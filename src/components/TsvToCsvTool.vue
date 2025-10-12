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

const title = 'TSV→CSV'
const inputPlaceholder = 'TSVデータを入力してください...'
const outputPlaceholder = 'CSV形式で表示されます'

const outputText = computed(() => {
  return processInput(inputText.value)
})

function processInput(input: string): string {
  return input
    .split(/\r?\n/)
    .map(line => line.split('\t').map(field =>
      (field.includes(',') || field.includes('"'))
        ? '"' + field.replace(/"/g, '""') + '"'
        : field
    ).join(','))
    .join('\n')
}
</script>
