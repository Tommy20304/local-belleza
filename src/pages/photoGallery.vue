<template>
  <div class="q-pa-md">
    <div class="row q-col-gutter-md">
      <div 
        v-for="(foto, index) in paginatedData" 
        :key="index" 
        class="col-12 col-sm-6 col-md-4 col-lg-3"
      >
        <q-card flat bordered class="cursor-pointer" @click="abrirImagen(index)">
          <q-img
            :src="foto.url"
            :ratio="18/9"
            class="rounded-borders"
            spinner-color="primary"
          >
            <div class="absolute-bottom text-subtitle2 text-center">
              {{ foto.titulo }}
            </div>
          </q-img>
        </q-card>
      </div>
      
    </div>
    <div class="flex flex-center q-mt-md">
      <q-pagination
        v-model="currentPage"
        :max="totalPages"
        direction-links
        boundary-links
        color="secondary"
      />
    </div>
    <q-dialog v-model="visorActivo">
      <q-card style="width: 700px; max-width: 90vw;">
        <q-img :src="fotos[indiceSeleccionado].url" />
        <q-card-actions align="right">
          <q-btn flat label="Cerrar" color="primary" v-close-popup />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </div>
</template>

<script setup>
import { ref, computed, watch} from 'vue'

const visorActivo = ref(false)
const indiceSeleccionado = ref(0)

//pagination const
const currentPage = ref(1);
const itemsPerPage = 9;

// Observamos cuando cambia la página, para retornar al inicio de la ventana
watch(currentPage, () => {
  // Retorna al inicio de la ventana de forma suave
  window.scrollTo({
    top: 0,
    behavior: 'smooth' // 'smooth' para animado, 'auto' para instantáneo
  })
})

const fotos = ref([
  { url: 'https://picsum.photos/id/10/500/500', titulo: 'Montañas' },
  { url: 'https://picsum.photos/id/20/500/500', titulo: 'Oficina' },
  { url: 'https://picsum.photos/id/30/500/500', titulo: 'Tecnología' },
  { url: 'https://picsum.photos/id/40/500/500', titulo: 'Ciudad' },
  { url: 'https://picsum.photos/id/40/500/500', titulo: 'Ciudad' },
  { url: 'https://picsum.photos/id/40/500/500', titulo: 'Ciudad' },
  { url: 'https://picsum.photos/id/40/500/500', titulo: 'Ciudad' },
  { url: 'https://picsum.photos/id/40/500/500', titulo: 'Ciudad' },
  { url: 'https://picsum.photos/id/40/500/500', titulo: 'Ciudad' },
  { url: 'https://picsum.photos/id/40/500/500', titulo: 'Ciudad' },
  { url: 'https://picsum.photos/id/40/500/500', titulo: 'Ciudad' },
  { url: 'https://picsum.photos/id/40/500/500', titulo: 'Ciudad' },
  { url: 'https://picsum.photos/id/40/500/500', titulo: 'Ciudad' },
  { url: 'https://picsum.photos/id/40/500/500', titulo: 'Ciudad' },
  { url: 'https://picsum.photos/id/40/500/500', titulo: 'Ciudad' },
  { url: 'https://picsum.photos/id/40/500/500', titulo: 'Ciudad' },
  { url: 'https://picsum.photos/id/40/500/500', titulo: 'Ciudad' },
])

const totalPages = computed(() => Math.ceil(fotos.value.length / itemsPerPage));

const paginatedData = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return fotos.value.slice(start, end);
})

const abrirImagen = (index) => {
  indiceSeleccionado.value = index
  visorActivo.value = true
}
</script>