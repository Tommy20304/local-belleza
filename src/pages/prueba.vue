<template>
  <q-layout view="lHh Lpr lFf">
    <mainNavbar />

    <q-page-container>
      <q-page class="q-pa-md">
        <h5>Contenido de la página</h5>
        <p>Al abrir el menú en mobile, verás que flota sobre este texto.</p>
      </q-page>
    </q-page-container>
  </q-layout>
</template>

<script setup>
import mainNavbar from '../components/mainNavbar.vue';
</script>