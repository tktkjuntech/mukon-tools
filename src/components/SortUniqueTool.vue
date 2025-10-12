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

const title = 'ソート＆重複削除'
const inputPlaceholder = 'リストを入力してください...'
const outputPlaceholder = 'ソート済み・重複削除済みリストが表示されます'

const outputText = computed(() => {
  return processInput(inputText.value)
})

function processInput(input: string): string {
  const lines = input.split(/\r?\n/).filter(l => l.trim() !== '')
  const uniq = Array.from(new Set(lines))
  return uniq.sort((a, b) => a.localeCompare(b)).join('\n')
}
</script>
