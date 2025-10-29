import type { Libro } from '@/models/Libro'
import { defineStore } from 'pinia'

interface BibliotecaState {
  isLoading: boolean
  data: Libro[]
  error: string | null
}

export const useBibliotecaStore = defineStore('biblioteca', {
  state: (): BibliotecaState => ({
    isLoading: true,
    data: [],
    error: null
  }),

  actions: {
    async fetchInitialData() {
      this.isLoading = true
      try {
        // Simulación de carga inicial
        await new Promise((r) => setTimeout(r, 300))
        this.data = [
          { id: 1, titulo: 'El Principito', autor: 'Antoine de Saint-Exupéry', paginas: 112, disponible: true },
          { id: 2, titulo: 'Ficciones', autor: 'Jorge Luis Borges', paginas: 224, disponible: false },
        ]
        this.error = null
      } catch (err) {
        this.error = 'Error al cargar los datos iniciales'
      } finally {
        this.isLoading = false
      }
    },

    addLibro(libro: Libro) {
      const exists = this.data.some((l) => l.titulo === libro.titulo)
      if (exists) {
        this.error = `El libro "${libro.titulo}" ya está registrado`
        return
      }

      this.data.push(libro)
      this.error = null
      console.log(`✅ Libro agregado: ${libro.titulo}`)
    },

    toggleDisponibilidad(id: number) {
      const libro = this.data.find((l) => l.id === id)
      if (!libro) {
        this.error = `No se encontró el libro con ID ${id}`
        return
      }

      libro.disponible = !libro.disponible
      this.error = null
      console.log(`📚 Estado actualizado: ${libro.titulo} → ${libro.disponible ? 'Disponible' : 'Prestado'}`)
    }
  },

  getters: {
    ordenarPorTitulo: (state): Libro[] => [...state.data].sort((a, b) => a.titulo.localeCompare(b.titulo)),

    ordenarPorAutor: (state): Libro[] => [...state.data].sort((a, b) => a.autor.localeCompare(b.autor)),

    ordenarPorPaginas: (state): Libro[] => [...state.data].sort((a, b) => a.paginas - b.paginas),

    totalLibros: (state): number => state.data.length
  }
})
