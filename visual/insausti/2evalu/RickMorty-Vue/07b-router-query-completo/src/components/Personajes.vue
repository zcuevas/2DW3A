<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import axios from 'axios'
import PersonajeCard from './PersonajeCard.vue'

const route = useRoute()
const router = useRouter()
const nombre = ref('')
const estado = ref('')
const pagina = ref(1)
const personajes = ref([])
const info = ref(null)
const cargando = ref(false)
const error = ref('')

async function cargarPersonajes() {
  cargando.value = true
  error.value = ''

  try {
    // La consulta de la URL contiene los filtros que ya se han aplicado.
    const respuesta = await axios.get('https://rickandmortyapi.com/api/character', {
      params: {
        name: route.query.nombre ?? '',
        status: route.query.estado ?? '',
        page: pagina.value
      }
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

// Buscar aplica el formulario en la URL y vuelve a la primera página.
function buscar() {
  router.push({
    query: { nombre: nombre.value.trim(), estado: estado.value, pagina: 1 }
  })
}

// Al cambiar de página, conservamos los filtros aplicados en la URL.
function anterior() {
  router.push({
    query: {
      nombre: route.query.nombre,
      estado: route.query.estado,
      pagina: pagina.value - 1
    }
  })
}

function siguiente() {
  router.push({
    query: {
      nombre: route.query.nombre,
      estado: route.query.estado,
      pagina: pagina.value + 1
    }
  })
}

// El watcher carga al entrar y cada vez que cambia la consulta.
watch(() => route.query, () => {
  nombre.value = route.query.nombre ?? ''
  estado.value = route.query.estado ?? ''
  pagina.value = Number(route.query.pagina ?? 1)
  cargarPersonajes()
}, { immediate: true })
</script>

<template>
  <section>
    <h2>Personajes</h2>
    <form @submit.prevent="buscar">
      <label>Nombre (API)<input v-model="nombre" placeholder="Ej.: Rick" /></label>
      <label>Estado (API)
        <select v-model="estado">
          <option value="">Todos</option>
          <option value="alive">Vivo</option>
          <option value="dead">Muerto</option>
          <option value="unknown">Desconocido</option>
        </select>
      </label>
      <button type="submit" :disabled="cargando">Buscar</button>
      <RouterLink :to="{ name: 'personajes' }" @click="nombre = ''; estado = ''">Quitar filtros</RouterLink>
    </form>
    <p v-if="cargando" class="mensaje" role="status">Cargando personajes…</p>
    <div v-else-if="error" class="mensaje error" role="alert">
      <p>{{ error }}</p>
      <button @click="cargarPersonajes">Reintentar</button>
    </div>
    <div v-else>
      <p>Personajes visibles: {{ personajes.length }} · Total de la búsqueda en la API: {{ info?.count ?? 0 }}</p>
      <p v-if="personajes.length === 0" class="mensaje">No hay resultados para esta búsqueda o página.</p>
      <ul v-else class="tarjetas">
        <PersonajeCard
          v-for="personaje in personajes"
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
