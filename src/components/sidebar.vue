<template>

<q-header elevated class="bg-secondary text-white">
  <q-toolbar>
    <q-btn
      flat
      dense
      round
      icon="menu"
      aria-label="Menu"
      @click="toggleLeftDrawer"
    />
    <q-toolbar-title>
      Area de Administración
    </q-toolbar-title>
  </q-toolbar>
</q-header>
<q-drawer
  v-model="leftDrawerOpen"
  show-if-above
  bordered
  :width="250"
  :breakpoint="600"
  class="bg-secondary text-white"
>
  <q-list>
    <q-item-label header style="color: white;">ADMINISTRACIÓN</q-item-label>
    <q-item clickable v-ripple :to="{ name: 'adminHome'}">
      <q-item-section avatar>
        <q-icon name="home" />
      </q-item-section>
      <q-item-section >Inicio</q-item-section>
    </q-item>
    <q-item clickable v-ripple :to="{ name: 'manageService'}">
      <q-item-section avatar>
        <q-icon name="add" />
      </q-item-section>
      <q-item-section>Gestionar Servicios</q-item-section>
    </q-item>
    <q-item clickable v-ripple :to="{ name: 'changePrices'}">
      <q-item-section avatar>
        <q-icon name="attach_money" />
      </q-item-section>
      <q-item-section>Cambiar Precios</q-item-section>
    </q-item>
  </q-list>
</q-drawer>

</template>

<script setup>
import { ref } from 'vue'

// Estado para controlar si el drawer está abierto o cerrado
const leftDrawerOpen = ref(false)

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value
}
</script>