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
                <q-scroll-area :style="servicios.length <= 3 ? `height: ${servicios.length * 60}px; max-width: 100%` : 'height: 300px; max-width: 100%'">
                  <q-list bordered separator>

                    <q-item v-ripple>
                      
                      <q-radio v-model="servicioAEliminar" :val="''" color="secondary"/>
                      <q-item-section>
                        <q-item-label>seleccionar nada</q-item-label>
                      </q-item-section>
                    </q-item>
                  
                  <q-item 
                    v-for="servicio in servicios" 
                    :key="servicio.id" 
                    tag="label" 
                    v-ripple
                    color="secondary"
                    :class="servicioAEliminar?.id === servicio.id ? 'bg-red-1' : ''"
                  >
                    <q-item-section side>
                      <q-radio v-model="servicioAEliminar" :val="servicio" color="secondary"/>
                    </q-item-section>
                    <q-item-section>
                      <q-item-label>{{ servicio.nombre }}</q-item-label>
                      <q-item-label caption>${{ servicio.precio }}</q-item-label>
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
                
                <q-scroll-area :style="servicios.length <= 3 ? `height: ${servicios.length * 60}px; max-width: 100%` : 'height: 300px; max-width: 100%'">
                  <q-list bordered separator>

                
                    <q-item>
                      
                      <q-radio v-model="servicioAModificar" :val="''" color="secondary"/>
                      <q-item-section>
                        <q-item-label>seleccionar nada</q-item-label>
                      </q-item-section>
                    </q-item>
                  

                  <q-item 
                    v-for="servicio in servicios" 
                    :key="servicio.id" 
                    tag="label" 
                    v-ripple
                    color="secondary"
                    :class="servicioAModificar?.id === servicio.id ? 'bg-green-1' : ''"
                  >
                    <q-item-section side>
                      <q-radio v-model="servicioAModificar" :val="servicio" color="secondary"/>
                    </q-item-section>
                    <q-item-section>
                      <q-item-label>{{ servicio.nombre }}</q-item-label>
                      <q-item-label caption>${{ servicio.precio }}</q-item-label>
                    </q-item-section>
                  </q-item>
                </q-list>
              </q-scroll-area>

             
              <div v-if="servicioAModificar" class="row q-col-gutter-md items-center q-pa-md">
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
import { ref, reactive } from 'vue'
import { useQuasar } from 'quasar'

const $q = useQuasar()
const tab = ref('insertar')

// Lista de servicios (Mock Data)
const servicios = ref([
  { id: 1, nombre: 'Manicure Spa', precio: 25 },
  { id: 2, nombre: 'Corte de Cabello', precio: 15 },
  { id: 3, nombre: 'Limpieza Facial', precio: 40 }
])

// --- Lógica Insertar ---
const nuevoServicio = reactive({
  nombre: '',
  precio: null,
  imagen: null
})

function guardarServicio() {
  if (nuevoServicio.nombre && nuevoServicio.precio) {
    const id = servicios.value.length + 1
    servicios.value.push({ id, ...nuevoServicio })
    $q.notify({ color: 'positive', message: 'Servicio agregado correctamente' })
    // Limpiar campos
    nuevoServicio.nombre = ''
    nuevoServicio.precio = null
    nuevoServicio.imagen = null
  }
}

// --- Lógica Eliminar ---
const servicioAEliminar = ref(null)

function eliminarServicio() {
  servicios.value = servicios.value.filter(s => s.id !== servicioAEliminar.value.id)
  $q.notify({ color: 'negative', message: 'Servicio eliminado' })
  servicioAEliminar.value = null
}

// --- Lógica Modificar ---
const servicioAModificar = ref(null)
const editForm = reactive({
  nombre: '',
  precio: null,
  imagen: null
})

function cargarDatosModificar(val) {
  if (val) {
    editForm.nombre = val.nombre
    editForm.precio = val.precio
    editForm.imagen = null // La imagen suele manejarse aparte
  }
}

function actualizarServicio() {
  const index = servicios.value.findIndex(s => s.id === servicioAModificar.value.id)
  if (index !== -1) {
    servicios.value[index] = { 
      ...servicios.value[index], 
      nombre: editForm.nombre, 
      precio: editForm.precio 
    }
    $q.notify({ color: 'secondary', message: 'Servicio actualizado' })
    servicioAModificar.value = null
  }
}
</script>

