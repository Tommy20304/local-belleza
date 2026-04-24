<template>
<q-page>
    <div class="q-pa-md text-center col-xs-12 col-sm-6 col-md-3 ">
        <h2>Manipular Precios</h2>
    
        <q-card v-for="item in service" class="card" >
            <q-card-section class="text-center">
                <h4>{{ item.name }}</h4>
            </q-card-section>

            <q-card-section class="row q-col-gutter-lg justify-center">
                <q-input filled color="secondary" label="Pago Movil" v-model="item.price.pagoMovil"> </q-input>
                <q-input filled color="secondary" label="Efectivo" v-model="item.price.efectivo"></q-input>
                <q-input filled color="secondary" label="Divisa" v-model="item.price.divisa"></q-input>
            </q-card-section>

            <q-btn 
              label="Modificar Precios" 
              type="submit" 
              color="secondary" 
              class="boton"
              @click="mostrarPrecio(item)"
              :disable="determinarComputed(item.computedValues)"
    
             
            />
        </q-card>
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

<style>

.card{
    max-width: 1000px; 
    margin: 0 auto; 
    margin-bottom: 50px;
}
.boton{
    margin-top: 20px; 
    margin-bottom: 20px;
}
</style>