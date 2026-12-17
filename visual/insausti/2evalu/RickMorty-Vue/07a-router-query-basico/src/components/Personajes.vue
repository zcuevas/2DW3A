<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import axios from 'axios'
import PersonajeCard from './PersonajeCard.vue'

const route = useRoute()
const personajes = ref([])
const cargando = ref(false)
const error = ref('')
const estado = ref('')

// Este filtro solo trabaja con los personajes recibidos, sin llamar a la API.
const personajesFiltrados = computed(() => {
  return personajes.value.filter(personaje =>
    !estado.value || personaje.status.toLowerCase() === estado.value
  )
})

const pagina = ref(1)
const info = ref(null)

async function cargarPersonajes() {
  cargando.value = true
  error.value = ''

  try {
    const respuesta = await axios.get('https://rickandmortyapi.com/api/character', {
      params: { name: route.query.nombre ?? '', page: pagina.value }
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

function anterior() {
  pagina.value--
  cargarPersonajes()
}

function siguiente() {
  pagina.value++
  cargarPersonajes()
}

// Cada nombre abre la primera página de su búsqueda.
watch(() => route.query.nombre, () => {
  pagina.value = 1
  cargarPersonajes()
}, { immediate: true })
</script>

<template>
  <section>
    <h2>Personajes</h2>
    <div class="filtros" aria-label="Búsquedas por nombre" role="group">
      <RouterLink to="/personajes?nombre=rick">Rick</RouterLink>
      <RouterLink to="/personajes?nombre=morty">Morty</RouterLink>
      <RouterLink to="/personajes">Todos los nombres</RouterLink>
    </div>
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
