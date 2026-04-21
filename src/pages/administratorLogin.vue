<template>
  <q-page class="flex flex-center bg-grey-2">
    <q-card sx="width: 400px; padding: 20px shadow-2">
      <q-card-section class="text-center">
        <div class="text-h5 text-weight-bold text-secondary" >Iniciar Como Administrador</div>
        <div class="text-grey-7">Ingresa tus credenciales para continuar</div>
      </q-card-section>

      <q-card-section>
        <q-form @submit="handleSubmit" class="q-gutter-md">

          <q-input
            filled
            v-model="loginData.password"
            :type="isPwd ? 'password' : 'text'"
            label="Contraseña"
            color="secondary"
            :rules="[val => val && val.length >= 6 || 'Mínimo 6 caracteres']"
          >
            <template v-slot:prepend>
              <q-icon name="lock" />
            </template>
            <template v-slot:append>
              <q-icon
                :name="isPwd ? 'visibility_off' : 'visibility'"
                class="cursor-pointer"
                @click="isPwd = !isPwd"
              />
            </template>
          </q-input>

          <div>
            <q-btn 
              label="Entrar" 
              type="submit" 
              color="secondary" 
              class="full-width"
              :loading="loading"
            />
          </div>
        </q-form>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref, reactive } from 'vue'

const isPwd = ref(true)
const loading = ref(false)

const loginData = reactive({
  password: ''
})

const handleSubmit = async () => {
  loading.value = true
  

    // Aquí iría tu lógica de autenticación (ej. llamada a Supabase o Axios)
    console.log('Datos enviados:', loginData);
    
    // Simulación de éxito
    loading.value = false;

}
</script>