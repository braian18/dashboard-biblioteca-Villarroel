<script setup lang="ts">
import type { Libro } from '@/models/Libro'
import { useBibliotecaStore } from '@/stores/biblioteca'

const props = defineProps<{
  libro: Libro
}>()

const store = useBibliotecaStore()

function toggleDisponibilidad() {
  store.toggleDisponibilidad(props.libro.id)
}
</script>

<template>
  <div
    class="bg-cyan-800 border border-cyan-700 rounded-xl p-4 hover:bg-cyan-700 transition-colors flex justify-between items-center"
    :class="{ 'opacity-60': !libro.disponible }"
  >
    <div>
      <p class="text-lg font-medium">{{ libro.titulo }}</p>
      <p class="text-sm text-cyan-400">
        Autor: {{ libro.autor }} — {{ libro.paginas }} páginas
      </p>
    </div>

    <div class="text-right">
      <p class="text-sm font-semibold"
         :class="libro.disponible ? 'text-emerald-400' : 'text-rose-900'">
        {{ libro.disponible ? 'Disponible' : 'Prestado' }}
      </p>
      <button
        @click="toggleDisponibilidad"
        class="mt-2 px-3 py-1 text-xs rounded-md border border-cyan-600 hover:bg-cyan-600 transition"
        :class="libro.disponible ? 'text-emerald-400' : 'text-rose-900'"
      >
        {{ libro.disponible ? 'Prestar' : 'Devolver' }}
      </button>
    </div>
  </div>
</template>
