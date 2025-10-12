import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../components/HomeView.vue'
import CsvToTsvTool from '../components/CsvToTsvTool.vue'
import TsvToCsvTool from '../components/TsvToCsvTool.vue'
import ObjectToJsonTool from '../components/ObjectToJsonTool.vue'
import SortUniqueTool from '../components/SortUniqueTool.vue'
import InClauseTool from '../components/InClauseTool.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomeView
  },
  {
    path: '/csv2tsv',
    name: 'CsvToTsv',
    component: CsvToTsvTool
  },
  {
    path: '/tsv2csv',
    name: 'TsvToCsv',
    component: TsvToCsvTool
  },
  {
    path: '/obj2json',
    name: 'ObjectToJson',
    component: ObjectToJsonTool
  },
  {
    path: '/sort-unique',
    name: 'SortUnique',
    component: SortUniqueTool
  },
  {
    path: '/in-clause',
    name: 'InClause',
    component: InClauseTool
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
