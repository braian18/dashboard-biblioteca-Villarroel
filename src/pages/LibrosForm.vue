<script setup lang="ts">
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useBibliotecaStore } from '@/stores/biblioteca'
import type { Libro } from '@/models/Libro'

const store = useBibliotecaStore()
const router = useRouter()

const form = reactive<Libro>({
  id: Date.now(),
  titulo: '',
  autor: '',
  paginas: 1,
  disponible: true
})

function guardarLibro() {
  if (!form.titulo.trim() || !form.autor.trim()) return
  store.addLibro({ ...form })
  router.push('/libros')
}
</script>

<template>
  <section class="bg-cyan-900 border border-cyan-700 rounded-2xl p-6 shadow-lg text-cyan-200 max-w-lg">
    <h2 class="text-2xl font-semibold mb-4">Agregar Nuevo Libro</h2>

    <form @submit.prevent="guardarLibro" class="space-y-4">
      <div>
        <label class="block text-sm mb-1">Título</label>
        <input v-model="form.titulo" type="text" class="w-full bg-cyan-800 border border-cyan-600 rounded-md px-3 py-2 focus:outline-none" required />
      </div>

      <div>
        <label class="block text-sm mb-1">Autor</label>
        <input v-model="form.autor" type="text" class="w-full bg-cyan-800 border border-cyan-600 rounded-md px-3 py-2" required />
      </div>

      <div>
        <label class="block text-sm mb-1">Páginas</label>
        <input v-model.number="form.paginas" type="number" min="1" class="w-full bg-cyan-800 border border-cyan-600 rounded-md px-3 py-2" required />
      </div>

      <div class="flex items-center gap-2">
        <input v-model="form.disponible" type="checkbox" class="accent-emerald-500 h-4 w-4" />
        <label class="text-sm">Disponible</label>
      </div>

      <div class="flex gap-3">
        <button type="submit" class="px-4 py-2 bg-emerald-500 text-cyan-900 rounded-md hover:bg-emerald-400 transition">
          Guardar
        </button>
        <RouterLink to="/libros" class="px-4 py-2 border border-cyan-600 rounded-md hover:bg-cyan-800 transition">
          Cancelar
        </RouterLink>
      </div>
    </form>
  </section>
</template>
