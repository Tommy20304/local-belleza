<template>
  <q-header elevated class="bg-white text-secondary q-py-sm">
    <q-toolbar class="container">
      <q-avatar size="60px">
        <q-img src="https://picsum.photos/600/600?random=3" />
      </q-avatar>
      <q-toolbar-title class="text-weight-bold text-h6">
        BESABET CHACÓN
      </q-toolbar-title>

      <q-space />

      <div class="gt-sm row q-gutter-md">
        <q-btn flat no-caps label="INICIO" :to="{ name: 'home', hash: '#hero' }" />
        <q-btn flat no-caps label="SOBRE MÍ" :to="{ name: 'home', hash: '#profile' }"/>
        <q-btn flat no-caps label="PRECIOS" :to="{ name: 'home', hash: '#prices' }"/>
        <q-btn flat no-caps label="CURSO" :to="{ name: 'agendar-curso'}"/>
        <q-btn flat no-caps label="TRABAJOS" :to="{ name: 'galeria-fotos'}"/>
        <q-btn flat no-caps label="AGENDAR CITA" :to="{ name: 'agendar-cita'}"/>
        <q-btn flat no-caps label="CONTACTO" :to="{ name: 'home', hash: '#contact' }"/>
      </div>

      <q-btn
        flat
        round
        dense
        icon="menu"
        class="lt-md"
        @click="drawer = !drawer"
      />
    </q-toolbar>
  </q-header>

  <q-drawer
    v-model="drawer"
    side="right"
    overlay
    bordered
    class="bg-accent text-secondary"
    :width="250"
  >
    <q-scroll-area class="fit">
      <q-list padding class="menu-list">
        <q-item clickable style="color: #7C138F" :to="{ name: 'home', hash: '#hero' }">
          <q-item-section avatar> <q-icon name="home" /> </q-item-section>
          <q-item-section> INICIO </q-item-section>
        </q-item>
        <q-item clickable style="color: #7C138F" :to="{ name: 'home', hash: '#profile' }">
          <q-item-section avatar> <q-icon name="person" /> </q-item-section>
          <q-item-section> SOBRE MÍ </q-item-section>
        </q-item>
        <q-item clickable style="color: #7C138F" :to="{ name: 'home', hash: '#prices' }">
          <q-item-section avatar> <q-icon name="school" /> </q-item-section>
          <q-item-section> PRECIOS </q-item-section>
        </q-item>
        <q-item clickable style="color: #7C138F">
          <q-item-section avatar> <q-icon name="school" /> </q-item-section>
          <q-item-section> CURSOS </q-item-section>
        </q-item>
        <q-item clickable style="color: #7C138F" :to="{ name: 'galeria-fotos'}">
          <q-item-section avatar> <q-icon name="chat" /> </q-item-section>
          <q-item-section> TRABAJOS </q-item-section>
        </q-item>
        <q-item clickable style="color: #7C138F" :to="{ name: 'agendar-cita'}">
          <q-item-section avatar> <q-icon name="email" /> </q-item-section>
          <q-item-section> AGENDAR CITA </q-item-section>
        </q-item>
        <q-item clickable  style="color: #7C138F" :to="{ name: 'home', hash: '#contact' }">
          <q-item-section avatar> <q-icon name="email" /> </q-item-section>
          <q-item-section> CONTACTO </q-item-section>
        </q-item>
      </q-list>
    </q-scroll-area>
  </q-drawer>
</template>

<script setup>
import { ref } from 'vue'

const drawer = ref(false)
</script>

<style lang="scss" scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
}

</style>