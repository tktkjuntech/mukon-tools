<template>
  <div>
    <h1 class="title">Mukon Toolsとは？</h1>
    
    <div class="description-section">
      <p class="description-text">
        Mukon Toolsは、データをどこにも送信せずにブラウザ上で直接処理できるツール群です。<br>
        プライバシーを重視し、すべての処理はあなたのブラウザ内で完結します。<br><br>
        CSVやTSVの変換、オブジェクトのJSON変換、リストのソート・重複削除、SQL IN句の整形など、<br>
        日常的なデータ処理作業を効率化するためのツールを提供しています。<br><br>
        このツール群はデータをサーバーや外部サービスに送信しません。<br>
        すべての処理はJavascriptで実行され、あなたのデータは常に安全に保たれます。
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
// ホーム画面のロジックは特に必要ありません
</script>

<style scoped>
.description-section {
  margin-bottom: 2rem;
  padding: 2rem;
  text-align: center;
}

.description-text {
  font-size: 1.1rem;
  line-height: 1.8;
  color: #444444;
  max-width: 800px;
  margin: 0 auto;
}

.tools-section {
  margin-top: 2rem;
}

.tools-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}

.tool-card {
  padding: 1.5rem;
  border-radius: 12px;
  text-decoration: none;
  transition: all 0.3s ease;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.tool-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
}

.tool-card .card-title {
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: #444444;
}

.tool-card .card-desc {
  font-size: 0.9rem;
  color: #666666;
  margin-bottom: 1rem;
  line-height: 1.5;
}

.tool-card .card-action {
  display: inline-block;
  padding: 8px 16px;
  border-radius: 999px;
  background: var(--accent);
  color: white;
  font-size: 0.9rem;
  font-weight: 600;
  transition: all 0.3s ease;
}

.tool-card:hover .card-action {
  background: #0f9488;
  transform: scale(1.05);
}

@media (max-width: 768px) {
  .description-section {
    padding: 1.5rem 1rem;
  }
  
  .description-text {
    font-size: 1rem;
  }
  
  .tools-grid {
    grid-template-columns: 1fr;
  }
}
</style>
