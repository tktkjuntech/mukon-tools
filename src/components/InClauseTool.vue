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

    <div class="options">
      <div class="option-group">
        <span class="option-label">囲み文字:</span>
        <label class="radio-option">
          <input 
            type="radio" 
            v-model="quoteType" 
            value="single"
          />
          シングルクォート
        </label>
        <label class="radio-option">
          <input 
            type="radio" 
            v-model="quoteType" 
            value="double"
          />
          ダブルクォート
        </label>
      </div>
      
      <div class="option-group">
        <span class="option-label">折り返し:</span>
        <label class="radio-option">
          <input 
            type="radio" 
            v-model="wrapCount" 
            :value="0"
          />
          折り返さない
        </label>
        <label class="radio-option">
          <input 
            type="radio" 
            v-model="wrapCount" 
            :value="5"
          />
          5件ずつ
        </label>
        <label class="radio-option">
          <input 
            type="radio" 
            v-model="wrapCount" 
            :value="10"
          />
          10件ずつ
        </label>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const inputText = ref('')
const quoteType = ref<'single' | 'double'>('single')
const wrapCount = ref(0)

const title = 'IN句整形'
const inputPlaceholder = '整形したいテキストを入力してください...\n\n例: \naaa\nbbb\nccc\n'
const outputPlaceholder = '結果がここに表示されます'

const outputText = computed(() => {
  return processInput(inputText.value)
})

function processInput(input: string): string {
  const items = input
    .split(/\r?\n|,/) // 改行かカンマ区切り
    .map(v => v.trim())
    .filter(v => v !== '')
  
  if (items.length === 0) return '()'
  
  // クォート文字の決定
  const quote = quoteType.value === 'single' ? "'" : '"'
  const escapeQuote = quoteType.value === 'single' ? "''" : '""'
  
  // クォート処理
  const quoted = items.map(v => `${quote}${v.replace(new RegExp(quote, 'g'), escapeQuote)}${quote}`)
  
  // 折り返し処理
  if (wrapCount.value > 0 && quoted.length > wrapCount.value) {
    // 改行で折り返すが、一つのIN句として出力
    const lines: string[] = []
    for (let i = 0; i < quoted.length; i += wrapCount.value) {
      const chunk = quoted.slice(i, i + wrapCount.value)
      lines.push(chunk.join(', '))
    }
    return `(\n${lines.join(',\n')}\n)`
  } else {
    return `(${quoted.join(', ')})`
  }
}
</script>
