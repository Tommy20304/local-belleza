<template>
  <q-layout view="lHh Lpr lFf">
    
    
    <sidebar v-if="iskey" />

    <q-page-container>
      <router-view />
    </q-page-container>

  </q-layout>
</template>

<script setup>
import sidebar from '../components/sidebar.vue';
import db from '../db';

const iskey = localStorage.getItem('key') === db.claveAcceso;
</script>