<template>
  <q-page padding class="bg-accent">
    <!-- Hero Section -->
    <div class="text-center q-mb-xl">
      <h1 class="text-h3 text-weight-bold text-pink-13">Información del Curso</h1>
    </div>

    <div class="row justify-center q-col-gutter-md">
      <div class="col-12 col-md-8">
        
        <!-- Cuestionario / Información del Curso -->
        <q-list bordered class="rounded-borders bg-white">
          
          <!-- ¿Qué vas a aprender? -->
          <q-expansion-item
            group="curso"
            icon="auto_awesome"
            label="¿Qué vas a aprender?"
            header-class="text-pink-13 text-weight-bold"
          >
            <q-card>
              <q-card-section>
                <ul class="q-pl-md">
                  <li>Diseño de cejas según la morfología del rostro.</li>
                  <li>Técnicas de depilación y perfilado.</li>
                  <li>Aplicación de pestañas pelo a pelo (Efecto natural y volumen).</li>
                  <li>Higiene, bioseguridad y cuidados post-procedimiento.</li>
                </ul>
              </q-card-section>
            </q-card>
          </q-expansion-item>

          <q-separator />

          <!-- Duración -->
          <q-expansion-item
            group="curso"
            icon="schedule"
            label="¿Cuánto dura el curso?"
            header-class="text-pink-13 text-weight-bold"
          >
            <q-card>
              <q-card-section>
                El curso tiene una duración total de <strong>4 semanas</strong>. 
                Se divide en sesiones teóricas online y prácticas presenciales intensivas los fines de semana.
              </q-card-section>
            </q-card>
          </q-expansion-item>

          <q-separator />

          <!-- Logros -->
          <q-expansion-item
            group="curso"
            icon="military_tech"
            label="¿Qué logras después del curso?"
            header-class="text-pink-13 text-weight-bold"
          >
            <q-card>
              <q-card-section>
                Al finalizar, recibirás un <strong>Certificado de Especialista en Mirada</strong>. 
                Estarás capacitada para montar tu propio estudio o trabajar en centros de estética de alto nivel, dominando las técnicas más demandadas del mercado.
              </q-card-section>
            </q-card>
          </q-expansion-item>

          <q-separator />

          <!-- Precios -->
          <q-expansion-item
            group="curso"
            icon="payments"
            label="Precios y Facilidades"
            header-class="text-pink-13 text-weight-bold"
          >
            <q-card>
              <q-card-section class="row items-center justify-between">
                <div>
                  <div class="text-h6 text-secondary">Inversión Total: $150</div>
                  <div class="text-caption">Incluye kit de materiales básicos para las prácticas.</div>
                </div>

              </q-card-section>
            </q-card>
          </q-expansion-item>

        </q-list>

      </div>
    </div>

    <div class="text-center q-mb-xl">
      <h1 class="text-h3 text-weight-bold text-pink-13">¿Te interesa? Inscríbete ahora</h1>
      <p class="text-body1">Presiona el boton para mandarle un mensaje a Besabet Chacon y agendar el curso</p>
    </div>

    <div class="row justify-center">
      <q-btn
        label="Enviar solicitud por WhatsApp"
        icon="fab fa-whatsapp"
        color="pink-12"
        size="lg"
        rounded
        class="send-button"
        @click="sendWhatsAppMessage"
      />
    </div>
  </q-page>
</template>

<script setup>
// Aquí puedes agregar lógica para manejar datos dinámicos si lo necesitas

function sendWhatsAppMessage() {
  const phoneNumber = '584126944356'; // Reemplaza con el número de teléfono de Besabet Chacon
  const message = encodeURIComponent('Hola Besabet, estoy interesada en inscribirme en el curso de Cejas y pestañas. ¿A qué hora puedo agendarla?');
  const url = `https://wa.me/${phoneNumber}?text=${message}`;
  window.open(url, '_blank');
}
</script>

<style scoped>

.text-secondary {
  color: #4a148c !important; /* Un tono púrpura elegante */
}

.send-button {
  font-weight: bold;
  letter-spacing: 1px;
  transition: all 0.3s ease;
  padding: 15px 25px;
  
  &:hover {
    transform: scale(1.05);
    background: #e91e63 !important; /* Un tono un poco más vibrante al pasar el mouse */
  }
}
</style>