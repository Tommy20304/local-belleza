<template>
  <q-page padding class="bg-grey-1 q-pa-lg">
      <div class="row justify-center">
      <div class="col-12 col-md-10 col-lg-8">
        <div class="text-h4 text-weight-bold text-secondary q-mb-xl text-center">
          Gestión de Servicios
        </div>

        <div class="row q-col-gutter-lg">
          <div class="col-12">
            <q-card flat bordered class="my-card shadow-2">
              <q-card-section class="bg-secondary text-white text-center">
                <div class="text-h6">INSERTAR</div>
              </q-card-section>
 
              <q-separator />

              <q-card-section class="q-pa-md">
                <div class="row q-col-gutter-md items-center">
                  <div class="col-12 col-sm-4">
                    <q-input 
                      outlined 
                      stack-label
                      v-model="nuevoServicio.nombre"
                      label="Nombre del Servicio"
                      color="secondary"
                    >
                      <template v-slot:prepend>
                        <q-icon name="smartphone" />
                      </template>
                    </q-input>
                  </div>

                  <div class="col-12 col-sm-4">
                    <q-input 
                      outlined 
                      stack-label
                      v-model.number="nuevoServicio.precio"
                      label="Precio"
                      color="secondary"
                      class="compact-select-input"
                    >
                      <template v-slot:prepend>
                        <q-select
                        v-model="nuevoServicio.moneda"
                        :options="['bs', '$']"
                        borderless
                        dense
                        options-dense
                        behavior="menu"
                        emit-value
                        map-options
                        color="secondary"
                        style="width: 45px;"
                        class="no-padding-select"
                      />
                      
                        
                      </template>
                    </q-input>
                  </div>

                  <div class="col-12 col-sm-4">
                    
                    <q-file 
                      outlined 
                      stack-label
                      v-model="nuevoServicio.imagen"
                      label="Imagen referencial"
                      accept="image/*"
                      color="secondary"
                    >
                      <template v-slot:prepend>
                        <q-icon name="attach_file" />
                      </template>
                    </q-file>
                  </div>
                </div>
              </q-card-section>

              <q-separator />

              <q-card-actions align="center" class="q-pa-md">
                <q-btn 
                  unelevated 
                  label="Guardar Servicio" 
                  icon="save"
                  color="secondary" 
                  :disable="!nuevoServicio.nombre || !nuevoServicio.precio || !nuevoServicio.imagen"
                  @click="guardarServicio"
                />
              </q-card-actions>
            </q-card>
          </div>

          <div class="col-12">
            <q-card flat bordered class="my-card shadow-2">
              <q-card-section class="bg-secondary text-white text-center">
                <div class="text-h6">ELIMINAR</div>
              </q-card-section>
 
              <q-separator />

              <q-card-section class="q-pa-md">
                <div class="text-h6 q-mb-md">Selecciona el servicio a eliminar</div>
                <q-scroll-area :style="db.servicios.length <= 3 ? `height: ${db.servicios.length * 60}px; max-width: 100%` : 'height: 300px; max-width: 100%'">
                  <q-list bordered separator>

                    <q-item v-ripple>
                      
                      <q-radio v-model="servicioAEliminar" :val="''" color="secondary"/>
                      <q-item-section>
                        <q-item-label>seleccionar nada</q-item-label>
                      </q-item-section>
                    </q-item>
                  
                  <q-item 
                    v-for="servicio, index in db.servicios" 
                    :key="index" 
                    tag="label" 
                    v-ripple
                    color="secondary"
                    :class="servicioAEliminar === servicio ? 'bg-red-1' : ''"
                  >
                    <q-item-section side>
                      <q-radio v-model="servicioAEliminar" :val="servicio" color="secondary"/>
                    </q-item-section>
                    <q-item-section>
                      <q-item-label>{{ servicio }}</q-item-label>
                      <q-item-label caption>${{ db.precios[servicio]["divisa"] }}</q-item-label>
                    </q-item-section>
                  </q-item>
                </q-list>
              </q-scroll-area>
              </q-card-section>

              <q-separator />

              <q-card-actions align="center" class="q-pa-md">
                <q-btn 
                  unelevated 
                  label="Eliminar Servicio" 
                  icon="delete_forever"
                  color="negative" 
                  :disable="!servicioAEliminar"
                  @click="eliminarServicio"
                />
              </q-card-actions>
            </q-card>
          </div>

          <div class="col-12">
            <q-card flat bordered class="my-card shadow-2">
              <q-card-section class="bg-secondary text-white text-center">
                <div class="text-h6">MODIFICAR</div>
              </q-card-section>
 
              <q-separator />


              <q-card-section class="q-pa-md">
                <div class="text-h6 q-mb-md">Selecciona el servicio a modificar</div>
                
                <q-scroll-area :style="db.servicios.length <= 3 ? `height: ${db.servicios.length * 60}px; max-width: 100%` : 'height: 300px; max-width: 100%'">
                  <q-list bordered separator>

                
                    <q-item>
                      
                      <q-radio v-model="servicioAModificar" :val="''" color="secondary"/>
                      <q-item-section>
                        <q-item-label>seleccionar nada</q-item-label>
                      </q-item-section>
                    </q-item>
                  

                  <q-item 
                    v-for="servicio, index in db.servicios" 
                    :key="index" 
                    tag="label" 
                    v-ripple
                    color="secondary"
                    :class="servicioAModificar === servicio ? 'bg-green-1' : ''"
                  >
                    <q-item-section side>
                      <q-radio v-model="servicioAModificar" :val="servicio" color="secondary"/>
                    </q-item-section>
                    <q-item-section>
                      <q-item-label>{{ servicio}}</q-item-label>
                      <q-item-label caption>${{ db.precios[servicio]["divisa"] }}</q-item-label>
                    </q-item-section>
                  </q-item>
                </q-list>
              </q-scroll-area>

             
              <div v-if="servicioAModificar" class="row q-col-gutter-md items-center q-pa-md">
                 <div class="col-12 col-sm-4">
                    <q-input 
                      outlined 
                      stack-label
                      v-model="editForm.nombre"
                      label="Nombre del Servicio"
                      color="secondary"
                    >
                      <template v-slot:prepend>
                        <q-icon name="smartphone" />
                      </template>
                    </q-input>
                  </div>

                  <div class="col-12 col-sm-4">
                    <q-input 
                      outlined 
                      stack-label
                      v-model.number="editForm.precio"
                      label="Precio"
                      color="secondary"
                    >
                      <template v-slot:prepend>
                        <q-icon name="payments" />
                      </template>
                    </q-input>
                  </div>

                  <div class="col-12 col-sm-4">
                    
                    <q-file 
                      outlined 
                      stack-label
                      v-model="editForm.imagen"
                      label="Imagen referencial"
                      accept="image/*"
                      color="secondary"
                    >
                      <template v-slot:prepend>
                        <q-icon name="attach_file" />
                      </template>
                    </q-file>
                  </div>
              </div>
             
              </q-card-section>

              <q-separator />

              <q-card-actions align="center" class="q-pa-md">
                <q-btn 
                  unelevated 
                  label="Actualizar Servicio" 
                  icon="edit"
                  color="secondary"
                  :disable="!servicioAModificar" 
                  @click="actualizarServicio"
                />
              </q-card-actions>
            </q-card>
          </div>
        </div>
      </div>
    </div>

  </q-page>
</template>

<script setup>
import { ref, reactive, watch } from 'vue'
import { useQuasar } from 'quasar'
import db from '../db';

const $q = useQuasar()
const tab = ref('insertar')



// --- Lógica Insertar ---
const nuevoServicio = reactive({
  nombre: '',
  precio: null,
  moneda: "bs",
  imagen: null
})

function guardarServicio() {
  if (nuevoServicio.nombre && nuevoServicio.precio) {
    const id = db.servicios.length + 1
    //db.servicios.push(nuevoServicio.nombre);
    $q.notify({ color: 'positive', message: 'Servicio agregado correctamente' })

    //llamar a la API para guardar el nuevo servicio

    // Limpiar campos
    nuevoServicio.nombre = ''
    nuevoServicio.precio = null
    nuevoServicio.imagen = null
  }
}

// --- Lógica Eliminar ---
const servicioAEliminar = ref(null)

function eliminarServicio() {
  db.servicios = db.servicios.filter(s => s !== servicioAEliminar.value)
  $q.notify({ color: 'negative', message: 'Servicio eliminado' })
  
  //**AQUI SE MANDA A LA API */

  servicioAEliminar.value = null


}

// --- Lógica Modificar ---
const servicioAModificar = ref(null)

const editForm = reactive({
  nombre: '',
  precio: null,
  imagen: null
})

watch(servicioAModificar, (nuevoValor) => {
  if (nuevoValor) {
    // Cargar datos del servicio seleccionado en el formulario de edición
    editForm.nombre = nuevoValor
    editForm.precio = db.precios[nuevoValor]["divisa"]
    //editForm.imagen = db.servicios.find(s => s.nombre === nuevoValor).imagen || null
  } else {
    // Limpiar formulario si no hay servicio seleccionado
    editForm.nombre = ''
    editForm.precio = null
    editForm.imagen = null
  }
})

function actualizarServicio() {
  //aqui se hace la peticion a la api

  $q.notify({ color: 'secondary', message: 'Servicio actualizado' })
  servicioAModificar.value = null
  
}
</script>

<style scoped>
/* Eliminamos el padding extra que Quasar añade a los controles internos del select */
:deep(.no-padding-select .q-field__control),
:deep(.no-padding-select .q-field__marginal) {
  padding: 0 !important;
  height: auto;
  min-height: 0;
  border: 0;
}

/* Ajuste opcional para centrar el texto del select si es necesario */
:deep(.no-padding-select .q-field__native) {
  padding: 0;
  justify-content: center;
}
</style>

