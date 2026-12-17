<script setup>
import { ref, onMounted, computed } from 'vue'
import axios from 'axios'
import PersonajeCard from './PersonajeCard.vue'

const personajes = ref([])
const nombre = ref('')
const cargando = ref(false)
const error = ref('')
const estado = ref('')

// Este filtro solo trabaja con los personajes recibidos, sin llamar a la API.
const personajesFiltrados = computed(() => {
  return personajes.value.filter(personaje =>
    !estado.value || personaje.status.toLowerCase() === estado.value
  )
})

async function cargarPersonajes() {
  cargando.value = true
  error.value = ''

  try {
    // Codificamos el nombre para que los espacios y símbolos viajen en la URL.
    const url = `https://rickandmortyapi.com/api/character?name=${encodeURIComponent(nombre.value.trim())}`
    const respuesta = await axios.get(url)
    personajes.value = respuesta.data.results
  } catch (e) {
    // La API devuelve 404 cuando la búsqueda no encuentra personajes.
    if (e.response?.status === 404) {
      personajes.value = []
    } else {
      error.value = 'No se han podido cargar los personajes. Comprueba la conexión.'
    }
  } finally {
    cargando.value = false
  }
}

// Pedimos los personajes al abrir la página.
onMounted(cargarPersonajes)
</script>

<template>
  <section>
    <h2>Personajes</h2>
    <form @submit.prevent="cargarPersonajes">
      <label>Nombre (API)<input v-model="nombre" placeholder="Ej.: Rick" /></label>
      <button type="submit" :disabled="cargando">Buscar</button>
    </form>
    <div class="filtros">
      <label>Estado (filtro local)
        <select v-model="estado">
          <option value="">Todos</option>
          <option value="alive">Vivo</option>
          <option value="dead">Muerto</option>
          <option value="unknown">Desconocido</option>
        </select>
      </label>
    </div>
    <p v-if="cargando" class="mensaje" role="status">Cargando personajes…</p>
    <div v-else-if="error" class="mensaje error" role="alert">
      <p>{{ error }}</p>
      <button @click="cargarPersonajes">Reintentar</button>
    </div>
    <div v-else>
      <p>Personajes visibles: {{ personajesFiltrados.length }}</p>
      <p v-if="personajesFiltrados.length === 0" class="mensaje">No hay personajes que coincidan en esta página.</p>
      <ul v-else class="tarjetas">
        <PersonajeCard
          v-for="personaje in personajesFiltrados"
          :key="personaje.id"
          :personaje="personaje"
        />
      </ul>
    </div>
  </section>
</template>
