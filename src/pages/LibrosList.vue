<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useBibliotecaStore } from '@/stores/biblioteca'
import LibroCard from '@/components/LibroCard.vue'

const store = useBibliotecaStore()

onMounted(() => {
  if (store.isLoading) store.fetchInitialData()
})

const librosOrdenados = computed(() => store.ordenarPorTitulo)
const isLoading = computed(() => store.isLoading)
const totalLibros = computed(() => store.totalLibros)
</script>

<template>
  <section class="bg-cyan-900 border border-cyan-700 rounded-2xl p-6 shadow-lg text-cyan-200">
    <header class="mb-6 border-b border-cyan-700 pb-3 flex justify-between items-center">
      <h2 class="text-2xl font-semibold tracking-wide">Lista de Libros</h2>
      <span class="text-sm text-cyan-500">Total: {{ totalLibros }}</span>
    </header>

    <div v-if="isLoading" class="text-center py-6 text-cyan-400">
      Cargando libros...
    </div>

    <div v-else-if="librosOrdenados.length === 0" class="text-center py-6 text-cyan-500 italic">
      No hay libros registrados aún.
    </div>

    <div v-else class="space-y-4">
      <LibroCard
        v-for="libro in librosOrdenados"
        :key="libro.id"
        :libro="libro"
      />
    </div>
  </section>
</template>
