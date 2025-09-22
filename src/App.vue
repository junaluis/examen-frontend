<template>
  <div>
    <Navbar />
    <div class="container mt-4">
      <div class="d-flex gap-2 mb-3">
        <RouterLink class="btn btn-primary" to="/">Calificaciones</RouterLink>
        <RouterLink class="btn btn-secondary" to="/registro">Registro</RouterLink>
      </div>
      <router-view />
    </div>
  </div>
</template>

<script setup>
import Navbar from '@/components/Navbar.vue'
</script>
