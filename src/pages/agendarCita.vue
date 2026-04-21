<template>
  <q-page class="bg-accent flex flex-center q-pa-md">
    <div class="text-center full-width" style="max-width: 800px">
      
      <h3 class="text-dark font q-mt-none q-mb-md">
        ¿Cómo Agendar tu cita?
      </h3>

      <q-card flat class="bg-transparent q-mb-xl">
        <q-card-section>
          <div class="text-h5 text-grey-9 text-weight-medium">
            Para agendar la cita, consulte al número de teléfono de Besabet Chacón: 
            <span class="text-secondary">0412-6944356</span>.
          </div>
          <div class="text-subtitle1 q-mt-sm text-grey-8">
            Comunícate con ella para cuadrar el horario, el servicio y los metodos de pago.
          </div>
        </q-card-section>
      </q-card>

      <div class="flex flex-center">
        <div class="video-container shadow-24">
          <video
            autoplay
            loop
            muted
            playsinline
            class="video-player"
          >
            <source src="../assets/video.mp4" type="video/mp4">
            Tu navegador no soporta videos.
          </video>
        </div>
      </div>

    </div>
  </q-page>
</template>

<script setup>
// Usando Composition API (Script Setup) que es el estándar actual de Quasar/Vue 3
</script>

<style lang="scss" scoped>
.font {
  font-family: cursive ,'Segoe Script', 'Comic Sans MS' ;
}

.video-container {
  width: 280px; // Un poco más estrecho para simular un móvil real
  height: 500px;
  border-radius: 35px; // Bordes más redondeados tipo smartphone
  overflow: hidden;
  background-color: #000;
  border: 8px solid #1a1a1a; // Marco más grueso para efecto de dispositivo
  position: relative;
}

.video-player {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

// Opcional: añade un reflejo sutil al video
.video-container::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 50%);
  pointer-events: none;
}
</style>