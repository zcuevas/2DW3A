<script setup>
import Cabecera from './components/Cabecera.vue'
import PiePagina from './components/PiePagina.vue'
</script>

<template>
  <Cabecera />
  <main>
    <RouterView />
  </main>
  <PiePagina />
</template>
