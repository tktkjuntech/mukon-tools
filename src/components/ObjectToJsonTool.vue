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

const title = 'オブジェクト → JSON'
const inputPlaceholder = 'JSONまたはオブジェクトリテラルを入力してください...\n\n例: {name: "田中", age: 30}'
const outputPlaceholder = 'JSON形式で表示されます'

const outputText = computed(() => {
  return processInput(inputText.value)
})

function processInput(input: string): string {
  if (!input.trim()) return ''
  
  try {
    // まずJSONとして解析を試行
    const jsonObj = JSON.parse(input)
    return JSON.stringify(jsonObj, null, 2)
  } catch {
    try {
      // JSONでない場合は、JavaScriptオブジェクトリテラルとして解析
      // 安全な方法でオブジェクトを構築
      const cleanedInput = input.trim()
      
      // 基本的なオブジェクトリテラルのみをサポート
      if (cleanedInput.startsWith('{') && cleanedInput.endsWith('}')) {
        // 簡単なオブジェクトリテラルを手動で解析
        const result = parseObjectLiteral(cleanedInput)
        return JSON.stringify(result, null, 2)
      }
      
      return '// サポートされていない形式です。JSONまたはオブジェクトリテラルを入力してください。'
    } catch {
      return '// 解析できませんでした。有効なJSONまたはオブジェクトリテラルを入力してください。'
    }
  }
}

function parseObjectLiteral(input: string): any {
  const tokens = tokenize(input)
  const parser = new ObjectParser(tokens)
  return parser.parse()
}

function tokenize(input: string): string[] {
  // 改行文字を除去
  const cleanedInput = input.replace(/\r?\n/g, ' ').replace(/\s+/g, ' ')
  
  const tokens: string[] = []
  let current = ''
  let inString = false
  let stringChar = ''
  
  for (let i = 0; i < cleanedInput.length; i++) {
    const char = cleanedInput[i]
    
    if (!inString) {
      if (char === '"' || char === "'") {
        if (current.trim()) {
          tokens.push(current.trim())
          current = ''
        }
        inString = true
        stringChar = char
        current = char
      } else if (char === '{' || char === '[' || char === '}' || char === ']') {
        if (current.trim()) {
          tokens.push(current.trim())
          current = ''
        }
        tokens.push(char)
      } else if (char === ',') {
        if (current.trim()) {
          tokens.push(current.trim())
          current = ''
        }
        tokens.push(',')
      } else if (char === ':') {
        if (current.trim()) {
          tokens.push(current.trim())
          current = ''
        }
        tokens.push(':')
      } else if (!/\s/.test(char)) {
        current += char
      }
    } else {
      current += char
      if (char === stringChar && cleanedInput[i-1] !== '\\') {
        inString = false
        tokens.push(current)
        current = ''
      }
    }
  }
  
  if (current.trim()) {
    tokens.push(current.trim())
  }
  
  return tokens.filter(token => token !== '')
}

class ObjectParser {
  private tokens: string[]
  private index = 0
  
  constructor(tokens: string[]) {
    this.tokens = tokens
  }
  
  parse(): any {
    return this.parseValue()
  }
  
  private parseValue(): any {
    const token = this.currentToken()
    
    if (token === '{') {
      return this.parseObject()
    } else if (token === '[') {
      return this.parseArray()
    } else if (token === 'true') {
      this.advance()
      return true
    } else if (token === 'false') {
      this.advance()
      return false
    } else if (token === 'null') {
      this.advance()
      return null
    } else if (token?.startsWith('"') && token.endsWith('"')) {
      this.advance()
      return token.slice(1, -1)
    } else if (token?.startsWith("'") && token.endsWith("'")) {
      this.advance()
      return token.slice(1, -1)
    } else if (token && !isNaN(Number(token))) {
      this.advance()
      return Number(token)
    } else if (token) {
      // クォートなしの文字列
      this.advance()
      return token
    }
    
    return undefined
  }
  
  private parseObject(): any {
    const obj: any = {}
    
    this.advance() // '{'
    
    while (this.currentToken() !== '}') {
      const key = this.parseKey()
      this.advance() // ':'
      const value = this.parseValue()
      
      obj[key] = value
      
      if (this.currentToken() === ',') {
        this.advance()
      }
    }
    
    this.advance() // '}'
    return obj
  }
  
  private parseArray(): any[] {
    const arr: any[] = []
    
    this.advance() // '['
    
    while (this.currentToken() !== ']') {
      const value = this.parseValue()
      arr.push(value)
      
      if (this.currentToken() === ',') {
        this.advance()
      }
    }
    
    this.advance() // ']'
    return arr
  }
  
  private parseKey(): string {
    const token = this.currentToken()
    if (token?.startsWith('"') && token.endsWith('"')) {
      this.advance()
      return token.slice(1, -1)
    } else if (token?.startsWith("'") && token.endsWith("'")) {
      this.advance()
      return token.slice(1, -1)
    } else {
      const key = token || ''
      this.advance()
      return key
    }
  }
  
  private currentToken(): string {
    return this.tokens[this.index] || ''
  }
  
  private advance(): void {
    this.index++
  }
}
</script>
