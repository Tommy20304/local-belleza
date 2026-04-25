<template>
  <q-layout view="lHh Lpr lFf">

    <sidebar />

    <q-page-container>
      <router-view />
    </q-page-container>

  </q-layout>
</template>

<script setup>
import sidebar from '../components/sidebar.vue';
</script>