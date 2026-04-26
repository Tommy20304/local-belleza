<template>
  <q-page class="bg-grey-1 q-pa-lg">
    
    <div class="row justify-between items-center q-mb-xl">
      <div class="col-12 col-md-8">
        <h1 class="text-h4 text-weight-bold text-secondary q-ma-none">
          ¡Bienvenido de nuevo, Administrador!
        </h1>
        <p class="text-subtitle1 text-grey-7">
          Gestiona los servicios y módulos de capacitación desde aquí.
        </p>
      </div>
      <div class="col-12 col-md-auto">
        <q-btn 
          color="negative" 
          icon="logout" 
          label="Cerrar Sesión" 
          outline
          @click="logout"
        />
      </div>
    </div>

    <div class="q-mb-xl">
      <div class="row items-center q-mb-md">
        <q-icon name="spa" color="secondary" size="md" class="q-mr-sm" />
        <h2 class="text-h5 text-weight-medium q-ma-none">Servicios Disponibles</h2>
      </div>
      
      <div >
        <q-list bordered separator class="bg-white rounded-borders">
            <q-item v-for="service, index in db.servicios" clickable v-ripple>
            <q-item-section avatar>
                <q-avatar color="secondary" text-color="white">
                {{ index + 1 }}
                </q-avatar>
            </q-item-section>

            <q-item-section>
                <q-item-label class="text-weight-bold">{{ service.toUpperCase() }}</q-item-label>
                <q-item-label caption lines="2">${{ db.precios[service]["pago-movil"] }}</q-item-label>
            </q-item-section>

            </q-item>
      </q-list>
      </div>
    </div>

    <div>
      <div class="row items-center q-mb-md">
        <q-icon name="school" color="secondary" size="md" class="q-mr-sm" />
        <h2 class="text-h5 text-weight-medium q-ma-none">Módulos del Curso</h2>
      </div>

      <q-list bordered separator class="bg-white rounded-borders">
        <q-item v-for="modulo, index in modulos" :key="modulo.id" clickable v-ripple>
          <q-item-section avatar>
            <q-avatar color="secondary" text-color="white">
              {{ index + 1 }}
            </q-avatar>
          </q-item-section>

          <q-item-section>
            <q-item-label class="text-weight-bold">{{ modulo.titulo }}</q-item-label>
            <q-item-label caption lines="2">{{ modulo.descripcion }}</q-item-label>
          </q-item-section>

        </q-item>
      </q-list>
    </div>

  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import db from '../db';

// Datos de ejemplo para servicios
const servicios = ref([
  { id: 1, nombre: 'Manicura Pro', precio: '$25.00', imagen: 'https://cdn.quasar.dev/img/parallax2.jpg' },
  { id: 2, nombre: 'Corte de Cabello', precio: '$35.00', imagen: 'https://cdn.quasar.dev/img/mountains.jpg' },
  { id: 3, nombre: 'Tratamiento Facial', precio: '$50.00', imagen: 'https://cdn.quasar.dev/img/donuts.png' },
  { id: 4, nombre: 'Maquillaje Social', precio: '$45.00', imagen: 'https://cdn.quasar.dev/img/material.png' }
])

// Datos de ejemplo para módulos
const modulos = ref([
  { id: 1, titulo: 'Introducción a la Estética', descripcion: 'Fundamentos básicos y normas de higiene.', completado: true },
  { id: 2, titulo: 'Colorimetría Avanzada', descripcion: 'Estudio profundo de pigmentos y mezclas.', completado: true },
  { id: 3, titulo: 'Gestión de Clientes', descripcion: 'Técnicas de fidelización y agenda.', completado: false },
  { id: 4, titulo: 'Marketing para Salones', descripcion: 'Cómo potenciar tu marca en redes sociales.', completado: false }
])

const logout = () => {
    localStorage.removeItem('key') // Elimina el key de autenticación
    window.location.href = '/' // Redirige al inicio de sesión
}
</script>

<style scoped>
.my-card {
  transition: transform 0.3s ease;
  border-radius: 12px;
}
.my-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
}
.rounded-borders {
  border-radius: 12px;
  overflow: hidden;
}
</style>