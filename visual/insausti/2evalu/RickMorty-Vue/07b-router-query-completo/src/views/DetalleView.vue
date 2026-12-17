<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import axios from 'axios'

const route = useRoute()
const personaje = ref(null)
const cargando = ref(false)
const error = ref('')

async function cargarDetalle() {
  cargando.value = true
  error.value = ''

  try {
    // El ID de la ruta indica qué personaje pedir a la API.
    const id = route.params.id
    const respuesta = await axios.get(`https://rickandmortyapi.com/api/character/${id}`)
    personaje.value = respuesta.data
  } catch {
    error.value = 'No se ha podido cargar el personaje.'
  } finally {
    cargando.value = false
  }
}

onMounted(cargarDetalle)
</script>

<template>
  <section>
    <p><RouterLink :to="{ name: 'personajes', query: route.query }">Volver al catálogo</RouterLink></p>
    <p v-if="cargando" class="mensaje" role="status">Cargando personaje…</p>
    <div v-else-if="error" class="mensaje error" role="alert">
      <p>{{ error }}</p>
      <button @click="cargarDetalle">Reintentar</button>
    </div>
    <article v-else-if="personaje" class="detalle">
      <img :src="personaje.image" :alt="personaje.name" />
      <div>
        <h2>{{ personaje.name }}</h2>
        <p><strong>ID:</strong> {{ personaje.id }}</p>
        <p><strong>Estado:</strong> {{ personaje.status }}</p>
        <p><strong>Especie:</strong> {{ personaje.species }}</p>
        <p><strong>Género:</strong> {{ personaje.gender }}</p>
        <p><strong>Origen:</strong> {{ personaje.origin.name }}</p>
        <p><strong>Localización:</strong> {{ personaje.location.name }}</p>
        <p><strong>Episodios:</strong> {{ personaje.episode.length }}</p>
      </div>
    </article>
  </section>
</template>
