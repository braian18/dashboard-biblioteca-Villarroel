<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const routeRef = ref(route)

function pageTitle(): string {
  const path = routeRef.value.path
  if (path.includes('/libros/nuevo')) return 'Nuevo Libro'
  if (path.includes('/libros')) return 'Lista de Libros'
  return 'Dashboard Biblioteca'
}
</script>

<template>
  <div class="min-h-screen flex flex-col bg-cyan-900 text-cyan-200">
    <header class="h-16 border-b border-cyan-700 bg-cyan-950 flex items-center justify-between px-6">
      <h1 class="text-2xl font-semibold tracking-wide">{{ pageTitle() }}</h1>
      <nav class="flex gap-4 text-sm">
        <RouterLink to="/libros" class="text-emerald-400 hover:underline">Libros</RouterLink>
        <RouterLink to="/libros/nuevo" class="text-blue-400 hover:underline">Agregar</RouterLink>
      </nav>
    </header>

    <main class="flex-1 p-6">
      <RouterView />
    </main>
  </div>
</template>
