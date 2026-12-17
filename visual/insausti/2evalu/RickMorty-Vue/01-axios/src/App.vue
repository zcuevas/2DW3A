<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const personajes = ref([])
const nombre = ref('')
const cargando = ref(false)
const error = ref('')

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
  <header class="cabecera">
    <h1>Rick and Morty</h1>
    <p>Catálogo de personajes</p>
  </header>
  <main>
    <section>
      <h2>Personajes</h2>
      <form @submit.prevent="cargarPersonajes">
        <label>Nombre (API)<input v-model="nombre" placeholder="Ej.: Rick" /></label>
        <button type="submit" :disabled="cargando">Buscar</button>
      </form>
      <p v-if="cargando" class="mensaje" role="status">Cargando personajes…</p>
      <div v-else-if="error" class="mensaje error" role="alert">
        <p>{{ error }}</p>
        <button @click="cargarPersonajes">Reintentar</button>
      </div>
      <div v-else>
        <p v-if="personajes.length === 0" class="mensaje">No hay personajes que coincidan.</p>
        <ul v-else class="tarjetas">
          <li v-for="personaje in personajes" :key="personaje.id" class="tarjeta">
            <img :src="personaje.image" :alt="personaje.name" loading="lazy" />
            <div>
              <h3>{{ personaje.name }}</h3>
              <p>Estado: {{ personaje.status }}</p>
              <p>Especie: {{ personaje.species }}</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  </main>
  <footer class="pie">Datos e imágenes: <a href="https://rickandmortyapi.com/" target="_blank" rel="noopener noreferrer">Rick and Morty API</a>.</footer>
</template>
