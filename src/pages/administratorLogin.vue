<template>
  <q-page class="flex flex-center bg-grey-2">
    <q-card sx="width: 400px; padding: 20px shadow-2">
      <q-card-section class="text-center">
        <div class="text-h5 text-weight-bold text-secondary" >Iniciar Como Administrador</div>
        <div class="text-grey-7">Ingresa tus credenciales para continuar</div>
      </q-card-section>

      <q-card-section>
        <q-form ref="formlogin" @submit="handleSubmit" class="q-gutter-md">

          <q-input
            filled
            v-model="password"
            :type="isPwd ? 'password' : 'text'"
            label="Contraseña"
            color="secondary"
            :error="errorObject.isError"
            :error-message="errorObject.errorMessages"
            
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
             
            />
          </div>
        </q-form>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref, reactive } from 'vue'
import db from '../db';

const isPwd = ref(true)

//to place the errors
const errorObject = reactive({
    isError: false,
    errorMessages: ''
})

const password = ref(null);

const handleSubmit = async () => {
    resetErrors();

    if(password.value.toLowerCase() != db.password){
        errorObject.isError = true;
        errorObject.errorMessages = "La contrase es Incorrecta";
        return;
    }

    localStorage.setItem('key', db.claveAcceso);
    window.location.href = "/admin/admin-home";   
}
function resetErrors(){
    errorObject.isError = false;
    errorObject.errorMessages = ''
}
</script>