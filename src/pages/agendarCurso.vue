<template>
  <q-page class="bg-accent flex flex-center q-pa-md">
    <div class="text-center full-width" style="max-width: 800px">
      
      <h3 class="text-dark font q-mt-none q-mb-md">
        ¿Cómo inscribirse en el curso?
      </h3>

      <q-card flat class="bg-transparent q-mb-xl">
        <q-card-section>
          <div class="text-h5 text-grey-9 text-weight-medium">
            Para inscribirse, consulte al número de teléfono de Besabet Chacón:
            <span class="text-secondary">0412-6944356</span>. Para definir el dia, el costo y los metodos de pago
          </div>
          <div class="text-subtitle1 q-mt-sm text-grey-10">
            El curso toma un total de 2 dias y si lo completa recibira un titulo como este.
          </div>
        </q-card-section>
      </q-card>

    <div class="col-12 col-sm-6 col-md-4 col-lg-3">
     <q-card flat bordered class="cursor-pointer">
        <q-img 
            src="https://picsum.photos/400/500?random=10" 
            class="rounded-borders" 
            :ratio="17/9"
            />
      </q-card>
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

</style>