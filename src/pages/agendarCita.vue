<template>
  <q-page class="full-page-container flex flex-center q-pa-lg">
    <div class="content-wrapper text-center">
      
      <header class="q-mb-xl">
        <h1 class="text-h2 text-weight-bolder q-mb-md" style="color: #f50057 ">
          Agenda tu Cita
        </h1>
        <p class="text-subtitle1 text-grey-8 shadow-text">
          Para agendar la cita, 
          por favor completa los siguientes campos. Al finalizar, pulsa el botón 
          para enviar un mensaje a Besabet Chacon. Si necesitas agregar mas informacion,
          puedes hacerlo en el mensaje de WhatsApp.
        </p>
      </header>

      <div class="row q-col-gutter-md justify-center items-center">
        <div class="col-12 col-sm-5">
          <q-select
            v-model="appointment.service"
            :options="db.servicios"
            label="Selecciona el servicio"
            outlined
            bg-color="white"
            color="pink-12"
            class="custom-input"
          >
            <template v-slot:prepend>
              <q-icon name="auto_awesome" color="pink-12" />
            </template>
          </q-select>
        </div>

        <div class="col-12 col-sm-5">
          <q-input
            v-model="appointment.time"
            label="¿A qué hora vendrás?"
            outlined
            bg-color="white"
            color="pink-12"
            class="custom-input"
          >
            <template v-slot:append>
              <q-icon name="access_time" class="cursor-pointer" color="pink-12">
                <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                  <q-time v-model="appointment.time" format24h>
                    <div class="row items-center justify-end">
                      <q-btn v-close-popup label="Listo" color="pink-12" flat />
                    </div>
                  </q-time>
                </q-popup-proxy>
              </q-icon>
            </template>
          </q-input>
        </div>

        <div class="col-12 q-mt-xl">
          <q-btn
            label="Enviar solicitud por WhatsApp"
            icon="fab fa-whatsapp"
            color="pink-12"
            size="lg"
            rounded
            unelevated
            padding="15px 40px"
            class="send-button shadow-5"
            @click="sendMessage"
          />
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { reactive } from 'vue'
import db from '../db'

const appointment = reactive({
  service: '',
  time: ''
})

const serviceOptions = [
  'Laminado de Cejas',
  'Extensiones punto a punto',
  'Volumen Ruso',
  'Depilación con Hilo',
  'Limpieza Facial Express'
]

const sendMessage = () => {
  if (!appointment.service || !appointment.time) {
    alert("Por favor rellena ambos campos antes de enviar.")
    return
  }

  const phoneNumber = "584120000000"
  const message = `¡Hola! ✨ Me gustaría agendar una cita:\n\n🌸 *Servicio:* ${appointment.service}\n⏰ *Hora:* ${appointment.time}\n\n¿Tienen disponibilidad?`
  
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
  window.open(whatsappUrl, '_blank')
}
</script>

<style lang="scss" scoped>
.full-page-container {
  /* Fondo con degradado suave */
  background: linear-gradient(135deg, #fff5f7 0%, #fce4ec 100%);
  min-height: 100vh;
}

.content-wrapper {
  width: 100%;
  max-width: 900px; /* Ancho máximo para que no se estire demasiado en monitores grandes */
}

.shadow-text {
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
}

.custom-input {
  transition: transform 0.3s ease;
  &:hover {
    transform: translateY(-2px);
  }
}

.send-button {
  font-weight: bold;
  letter-spacing: 1px;
  transition: all 0.3s ease;
  
  &:hover {
    transform: scale(1.05);
    background: #e91e63 !important; /* Un tono un poco más vibrante al pasar el mouse */
  }
}

/* Ajustes para móviles */
@media (max-width: 600px) {
  .text-h2 {
    font-size: 2.5rem;
  }
}
</style>