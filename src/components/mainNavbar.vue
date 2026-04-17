<template>
  <q-header elevated class="bg-primary-red text-white">
    <q-toolbar class="q-py-sm">
      <q-btn
        flat dense round icon="menu"
        class="lt-md"
        @click="leftDrawerOpen = !leftDrawerOpen"
      />
      <q-toolbar-title class="text-center text-uppercase text-weight-bold">
        Estilista Profesional
      </q-toolbar-title>
    </q-toolbar>
  </q-header>

  <q-drawer
    v-model="leftDrawerOpen"
    side="left"
    bordered
    overlay
    behavior="mobile"
    class="bg-grey-1"
  >
    <q-scroll-area class="fit">
      <q-list padding>
        <q-item-label header class="text-primary-red text-weight-bold">MENÚ</q-item-label>
        <q-item clickable to="/">
          <q-item-section avatar><q-icon name="home" /></q-item-section>
          <q-item-section>Inicio</q-item-section>
        </q-item>
        </q-list>
    </q-scroll-area>
  </q-drawer>
</template>

<script setup>
import { ref } from 'vue'
const leftDrawerOpen = ref(false)
</script>