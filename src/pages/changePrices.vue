<template>
  <q-page class="bg-grey-1 q-pa-lg">
    <div class="row justify-center">
      <div class="col-12 col-md-10 col-lg-8">
        <div class="text-h4 text-weight-bold text-secondary q-mb-xl text-center">
          Manipular Precios
        </div>

        <div class="row q-col-gutter-lg">
          <div v-for="item in service" :key="item.name" class="col-12">
            <q-card flat bordered class="my-card shadow-2">
              <q-card-section class="bg-secondary text-white">
                <div class="text-h6">{{ item.name }}</div>
              </q-card-section>

              <q-separator />

              <q-card-section class="q-pa-md">
                <div class="row q-col-gutter-md items-center">
                  <div class="col-12 col-sm-4">
                    <q-input 
                      outlined 
                      stack-label
                      v-model.number="item.price.pagoMovil"
                      label="Pago Móvil"
                      prefix="Bs."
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
                      v-model.number="item.price.efectivo"
                      label="Efectivo"
                      prefix="Bs."
                      color="secondary"
                    >
                      <template v-slot:prepend>
                        <q-icon name="payments" />
                      </template>
                    </q-input>
                  </div>

                  <div class="col-12 col-sm-4">
                    <q-input 
                      outlined 
                      stack-label
                      v-model.number="item.price.divisa"
                      label="Divisa"
                      prefix="$"
                      color="secondary"
                    >
                      <template v-slot:prepend>
                        <q-icon name="attach_money" />
                      </template>
                    </q-input>
                  </div>
                </div>
              </q-card-section>

              <q-separator />

              <q-card-actions align="right" class="q-pa-md">
                <q-btn 
                  unelevated 
                  label="Guardar Cambios" 
                  icon="save"
                  color="secondary" 
                  :disable="determinarComputed(item.computedValues)"
                  @click="mostrarPrecio(item)"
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
import { computed, reactive, ref, watch } from 'vue';
import info from "../info.json"

const cambio = ref(false);
const lista = ref(["hola", "como"]);
const service = info.servicios.reduce((acc, service) => {

    const ObjectPrices = reactive({
        pagoMovil: info.precios[service]["pago-movil"],
        efectivo: info.precios[service]["efectivo"],
        divisa: info.precios[service]["divisa"]
    });

    //computed values
    const pagoMovil = computed(() => info.precios[service]["pago-movil"] != ObjectPrices.pagoMovil);
    const efectivo =  computed(() => info.precios[service]["efectivo"] != ObjectPrices.efectivo);
    const divisa = computed(() => info.precios[service]["divisa"] != ObjectPrices.divisa);


    //array of computed values
    const computedArray = [pagoMovil, efectivo, divisa];

    const object = {name: service, price: ObjectPrices, computedValues: computedArray};
    acc.push(object);

    return acc;
}, [])

function determinarComputed(computedArray){
    for(let i of computedArray){ 
        if(i.value === true){
            return false
        }      
    }
    return true;
}

function mostrarPrecio(object){
    console.log(object.name, object.price.pagoMovil);
    console.log(service[0].computedValues)
}
</script>

<style scoped>
.my-card {
  transition: transform 0.2s ease-in-out;
  border-radius: 12px;
}
.my-card:hover {
  transform: translateY(-4px);
}
</style>