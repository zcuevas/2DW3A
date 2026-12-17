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

const nombreBuscado = ref('')
const pagina = ref(1)
const info = ref(null)

async function cargarPersonajes() {
  cargando.value = true
  error.value = ''

  try {
    const respuesta = await axios.get('https://rickandmortyapi.com/api/character', {
      params: { name: nombreBuscado.value, page: pagina.value }
    })
    personajes.value = respuesta.data.results
    info.value = respuesta.data.info
  } catch (e) {
    if (e.response?.status === 404) {
      personajes.value = []
      info.value = null
    } else {
      error.value = 'No se han podido cargar los personajes. Comprueba la conexión.'
    }
  } finally {
    cargando.value = false
  }
}

// La paginación usa el nombre de la última búsqueda enviada.
function buscar() {
  nombreBuscado.value = nombre.value.trim()
  pagina.value = 1
  cargarPersonajes()
}

function anterior() {
  pagina.value--
  cargarPersonajes()
}

function siguiente() {
  pagina.value++
  cargarPersonajes()
}

onMounted(cargarPersonajes)
</script>

<template>
  <section>
    <h2>Personajes</h2>
    <form @submit.prevent="buscar">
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
      <p>Personajes visibles: {{ personajesFiltrados.length }} · Total de la búsqueda en la API: {{ info?.count ?? 0 }}</p>
      <p v-if="personajesFiltrados.length === 0" class="mensaje">No hay personajes que coincidan en esta página.</p>
      <ul v-else class="tarjetas">
        <PersonajeCard
          v-for="personaje in personajesFiltrados"
          :key="personaje.id"
          :personaje="personaje"
        />
      </ul>
    </div>
    <div v-if="!cargando && !error && info" class="paginacion">
      <button @click="anterior" :disabled="!info.prev">Anterior</button>
      <span>Página {{ pagina }} de {{ info.pages }}</span>
      <button @click="siguiente" :disabled="!info.next">Siguiente</button>
    </div>
  </section>
</template>
