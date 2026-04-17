<template>
  <q-layout view="lHh Lpr lFf">
    
    <navbar />

    <q-page-container>
      <router-view />
    </q-page-container>

  </q-layout>
</template>

<script setup>
import navbar from '../components/navbar.vue';
</script>