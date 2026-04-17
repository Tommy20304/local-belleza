import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './routes';
import { createPinia } from 'pinia';
import piniaPluginPresistedState from "pinia-plugin-persistedstate"; //esta dependencia sirve para que las variables de los stores persistan y no se reinicien cuando se reinicia la pagina
import { Quasar } from 'quasar'

// Importar iconos y estilos base
import '@quasar/extras/material-icons/material-icons.css'
import 'quasar/src/css/index.sass'


const pinia = createPinia() //se usa para poder utilizar pinia
//pinia permite crear store, que son elementos, como variables, funciones etc, que se cualquier pagina de la aplicacion puede acceder
pinia.use(piniaPluginPresistedState) //le estamos diciendo que use esta libreria

const myApp = createApp(App);

myApp.use(router).use(pinia)

myApp.use(Quasar, {
  plugins: {}, // Aquí puedes añadir Notify, Dialog, etc.
  
})

myApp.mount('#app')
