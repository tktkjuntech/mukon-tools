<template>
  <div>
    <header class="site-header glass">
      <div class="header-inner">
        <router-link to="/" class="brand">Mukon Tools</router-link>
        <div class="tagline">データをどこにも送信せず使えるツール群</div>
      </div>
    </header>
    
    <main class="container glass" id="main-content">
      <router-view />
    </main>
    
    <footer class="site-footer glass">
      <h2 class="subtitle">Tools</h2>
      <div class="cards">
        <router-link to="/csv2tsv" class="card">
          <div class="card-title">CSV→TSV</div>
          <div class="card-desc">CSVをTSVに変換します</div>
          <div class="card-action">実行</div>
        </router-link>
        <router-link to="/tsv2csv" class="card">
          <div class="card-title">TSV→CSV</div>
          <div class="card-desc">TSVをCSVに変換します</div>
          <div class="card-action">実行</div>
        </router-link>
        <router-link to="/obj2json" class="card">
          <div class="card-title">オブジェクト → JSON</div>
          <div class="card-desc">オブジェクトをJSONに変換します</div>
          <div class="card-action">実行</div>
        </router-link>
        <router-link to="/sort-unique" class="card">
          <div class="card-title">ソート＆重複削除</div>
          <div class="card-desc">リストをソートし重複削除します</div>
          <div class="card-action">実行</div>
        </router-link>
        <router-link to="/in-clause" class="card">
          <div class="card-title">IN句整形</div>
          <div class="card-desc">テキストリストをSQL IN句に</div>
          <div class="card-action">実行</div>
        </router-link>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
// Vue Routerを使用するため、コンポーネントの切り替えロジックは不要になりました
</script>
