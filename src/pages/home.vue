<template>
  <q-page class="bg-primary text-secondary">
    
    <div id="#" class="row items-center q-col-gutter-lg q-pa-lg container contacto" >
      <div class="col-xs-12 col-md-6 text-center text-md-left">
        <h1 class="text-h3 text-weight-bolder q-mt-none q-mb-md">¡BIENVENIDA!</h1>
        <h2 class="text-h2 text-weight-bold q-mb-xl">CURSO<br>CEJAS Y<br>PESTAÑAS</h2>
        <q-btn 
          color="secondary" 
          label="INSCRIBIRSE AHORA" 
          no-caps 
          size="lg" 
          padding="md xl"
        />
      </div>
      <div class="col-xs-12 col-md-6 text-center q-mt-lg q-mt-md-none">
        <q-card flat bordered class="rounded-borders bg-white">
          <q-img src="https://picsum.photos/600/600?random=1" style="max-width: 500px; width: 100%;" />
        </q-card>
      </div>
    </div>

    <div id="#1" class="bg-accent q-py-xl  q-px-md">
      <div class="row items-center q-col-gutter-lg container">
        <div class="col-xs-12 col-md-5 text-center">
          <q-card flat bordered class="rounded-borders bg-white q-pa-sm ">
            <q-img src="../assets/46595684_386015135499993_2176722158251663230_n.jpg" style="max-width: 300px; width: 100%;" />
          </q-card>
        </div>
        <div class="col-xs-12 col-md-7">
          <h3 class="text-h4 text-weight-bold q-mt-none q-mb-md">Conoce a Besabet</h3>
          <p class="text-body1 q-mb-lg">Descripción profesional de Besabet Chacón, su experiencia y pasión por la estética...</p>
          <q-list dense>
            <q-item><q-item-section avatar><q-icon name="check" color="secondary"/></q-item-section><q-item-section>Esteticista Profesional</q-item-section></q-item>
            <q-item><q-item-section avatar><q-icon name="check" color="secondary"/></q-item-section><q-item-section>Especialista en Microblading</q-item-section></q-item>
            <q-item><q-item-section avatar><q-icon name="check" color="secondary"/></q-item-section><q-item-section>Certificación Internacional</q-item-section></q-item>
          </q-list>
        </div>
      </div>
    </div>

    <div class=" q-py-xl">
      <div class="container q-px-md text-center">
        <h3 class="text-h4 text-weight-bold q-mb-xl">Trabajos</h3>
        
        <div class="row q-col-gutter-md justify-center">
          <div v-for="n in 3" :key="n" class="col-xs-12 col-sm-6 col-md-4">
            <q-card flat bordered class="bg-white q-pa-md">
              <div class="row items-center q-mb-sm">
                <q-avatar size="50px" class="q-mr-md">
                  <q-img :src="`https://picsum.photos/100/100?random=${n+10}`" />
                </q-avatar>
                <div class="text-left">
                  <div class="text-weight-bold">Cliente {{ n }}</div>
                  <q-rating v-model="rating" size="18px" color="secondary" readonly />
                </div>
              </div>
              <p class="text-caption text-grey-8 text-left">"Increíble curso. Aprendí muchísimo y Besabet explica todo súper claro. ¡Súper recomendada!"</p>
            </q-card>
          </div>
        </div>
      </div>
    </div>

    <div class="bg-accent q-py-xl">
      <div class="container text-center q-px-md">
        <h3 class="text-h4 text-weight-bold q-mb-xl">Módulos del Curso</h3>
        
        <div class="row q-col-gutter-md">
          <div v-for="modulo in modulos" :key="modulo.titulo" class="col-xs-12 col-sm-6 col-md-3">
            <q-card flat bordered class="bg-white q-pa-md text-center flex flex-center" style="height: 100%">
              <q-icon :name="modulo.icono" size="xl" color="secondary" class="q-mb-md" />
              <div class="text-weight-bold q-mb-xs">{{ modulo.titulo }}</div>
              <div class="text-caption text-grey-8">{{ modulo.texto }}</div>
            </q-card>
          </div>
        </div>
      </div>
    </div>

    <section id="#2" class="q-py-xl container q-px-md">
      <div class="row q-col-gutter-lg items-center">
        <div class="col-xs-12 col-md-6">
          <h3 class="text-h4 text-weight-bold q-mt-none q-mb-md">Contacto</h3>
          <q-form class="q-gutter-md">
            <q-input v-model="form.nombre" label="Nombre" outlined dense bg-color="white" />
            <q-input v-model="form.email" label="Email" outlined dense type="email" bg-color="white" />
            <q-input v-model="form.mensaje" label="Mensaje" outlined dense type="textarea" bg-color="white" />
            <q-btn label="WhatsApp" color="secondary" icon="chat" class="full-width" no-caps />
          </q-form>
        </div>
        <div class="col-xs-12 col-md-6 q-mt-lg q-mt-md-none text-center">
          <q-card flat bordered class="bg-white">
            <q-img src="https://picsum.photos/600/400?random=3" style="max-width: 500px; width: 100%;" />
          </q-card>
        </div>
      </div>
    </section>

  </q-page>
</template>

<script setup>
import { ref, reactive } from 'vue'

const rating = ref(5)

const form = reactive({
  nombre: '',
  email: '',
  mensaje: ''
})

const modulos = [
  { icono: 'spa', titulo: 'Microblading', texto: 'Técnica de maquillaje semipermanente para cejas perfectas.' },
  { icono: 'visibility', titulo: 'Laminado', texto: 'Tratamiento para diseñar y fijar el vello de las cejas.' },
  { icono: 'remove_red_eye', titulo: 'Extensiones de Pestañas', texto: 'Técnicas para aplicar extensiones pelo a pelo y volumen.' },
  { icono: 'face', titulo: 'Visajismo', texto: 'Estudio de las facciones para un diseño personalizado.' }
]
</script>

<style lang="scss" scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
}



// Clases de utilidad para alineación de texto responsiva
@media (max-width: $breakpoint-sm-max) {
  .text-md-left {
    text-align: center;
  }
}
@media (min-width: $breakpoint-md-min) {
  .text-md-left {
    text-align: left;
  }
}
</style>