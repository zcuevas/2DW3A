<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()

// Cada instancia recibe un personaje del componente padre.
defineProps(['personaje'])
</script>

<template>
  <li class="tarjeta">
    <img :src="personaje.image" :alt="personaje.name" loading="lazy" />
    <div>
      <h3>{{ personaje.name }}</h3>
      <p>Estado: {{ personaje.status }}</p>
      <p>Especie: {{ personaje.species }}</p>
      <RouterLink :to="{ name: 'detalle', params: { id: personaje.id }, query: route.query }">Ver detalle</RouterLink>
    </div>
  </li>
</template>
