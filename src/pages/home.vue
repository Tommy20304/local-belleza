<template>
  <q-page class="text-grey-9">
    
    <section id="hero" class="hero-section relative-position flex flex-center text-center">
      <div class="hero-overlay absolute-full"></div>
      
      <div class="hero-content q-pa-md">
        <h1 class="font-brush text-dark q-ma-none welcome-text">¡BIENVENIDA!</h1>
        <h2 class="font-title q-my-md main-title">
          LOCAL<br>CEJAS Y<br>PESTAÑAS
        </h2>
        <q-btn 
          class="hero-btn q-mt-md"
          label="AGENDA TU CITA" 
          no-caps 
          unelevated
          size="lg" 
          padding="12px 40px"
          :to="{ name: 'agendar-cita'}"
        />
      </div>
    </section>

    <section id="profile" class="q-py-xl know-more q-px-md">
      <div class="row q-col-gutter-xl items-center">
        <div class="col-xs-12 col-md-4 text-center text-md-left">
          <div class="profile-img-wrapper  relative-position">
            <div class="profile-bg-offset absolute"></div>
            <q-img 
              src="https://picsum.photos/400/500?random=10" 
              class="profile-img relative-position  rounded-borders" 
              ratio="0.8"
            />
          </div>
        </div>
        
        <div class="col-xs-12 col-md-8">
          <h3 class="text-h4 text-weight-bolder text-white q-mt-none q-mb-md">Conoce a Besabet</h3>
          <p class="text-body1 text-know-more q-mb-md">
            Besabet Chacón es una esteticista experta en cejas y pestañas, dedicada a realzar la belleza natural con técnicas de vanguardia y atención personalizada.
          </p>
          <p class="text-subtitle2 text-weight-bold  text-white q-mb-sm">Credenciales Profesionales:</p>
          <q-list dense class="text-body2 text-grey-8">
            <q-item class="q-px-none text-know-more"><q-item-section avatar min-width="30px"><q-icon name="circle" size="8px" color="white"/></q-item-section><q-item-section>Esteticista Facial - 2019</q-item-section></q-item>
            <q-item class="q-px-none text-know-more"><q-item-section avatar min-width="30px"><q-icon name="circle" size="8px" color="white"/></q-item-section><q-item-section>Especialista en Microblading</q-item-section></q-item>
            <q-item class="q-px-none text-know-more"><q-item-section avatar min-width="30px"><q-icon name="circle" size="8px" color="white"/></q-item-section><q-item-section>Esteticista Profesional Master</q-item-section></q-item>
          </q-list>
        </div>
      </div>
    </section>

    <section id="prices" class=" q-py-lg bg-grey-1">
    <div class="container-fluid">
      
      <q-card flat class="price-section-card no-border-radius">
        <q-card-section class="row items-center q-pb-none">
          <div class="text-h5 text-weight-bolder text-secondary">Precio de Servicios</div>
          <q-space />
          <q-badge outline color="secondary" class="q-pa-sm">
            Tasa: {{ tasaCambio }} BS/$
          </q-badge>
        </q-card-section>

        <q-card-section>
          <q-list class="row q-col-gutter-md">
            <q-item 
              v-for="[key, value] of Object.entries(db.precios)" 
              :key="key" 
              class="col-12 col-md-6 q-mb-sm item-border"
            >
              <q-item-section>
                <q-item-label class="text-subtitle1 text-weight-bold">{{ key }}</q-item-label>
              </q-item-section>

              <q-item-section side class="price-container">
                <div class="text-right">
                  <div class="text-h6 text-green-8">${{ value.divisa }}</div>
                  
                  <div class="text-caption text-dark">
                    <q-icon name="smartphone" size="xs" class="text-dark"/> 
                    Pago Movil: {{ (value.divisa * tasaCambio).toLocaleString('es-VE') }} BS
                  </div>
                  
                  <div class="text-caption text-orange-9">
                    <q-icon name="payments" size="xs" />
                    Efectivo: {{ (value.divisa * tasaCambio).toLocaleString('es-VE') }} BS
                  </div>
                </div>
              </q-item-section>
            </q-item>
          </q-list>
        </q-card-section>

        <q-card-section class="text-center q-pt-md">
          <p class="text-caption text-dark italic">
            * Los precios en bolívares están sujetos a cambios según la fluctuación de la tasa del día.
          </p>
        </q-card-section>
      </q-card>

    </div>
  </section>

    <section class="q-py-xl bg-primary">
      <div class="container q-px-md text-center">
        <h3 class="text-h4 text-weight-bolder text-dark q-mb-xl">Trabajos</h3>
        
        <div class="  justify-center">
          <q-carousel
          v-model="slide"
          transition-prev="slide-right"
          transition-next="slide-left"
          swipeable
          animated
          control-color="primary"
          navigation
          padding
          arrows
          infinite
          height="400px"
          width="200px"
          class="bg-grey-1 shadow-2 rounded-borders"
        >
        <q-carouser-slide v-for="(img, index) in imagen"
          :key="index"
          :name="index"
          :img-src="img.url" class="no-padding">
        
          <q-img
          :src=img.url
          class="full-height"
          fit="contain" 
          />
        </q-carouser-slide>

        
        
        </q-carousel>
          <!-- Tu comentario aquí 
          <div v-for="n in 3" :key="n" class="col-xs-12 col-sm-6 col-md-4">
            <q-card flat class="testimonial-card q-pa-lg text-center relative-position q-mt-md">
              <q-avatar size="70px" class="absolute-top testimonial-avatar shadow-2">
                <q-img :src="`https://picsum.photos/100/100?random=${n+20}`" />
              </q-avatar>
              <div class="q-pt-lg q-mt-sm">
                <p class="text-caption text-dark text-italic">
                  "Excelente experiencia, el curso superó mis expectativas. Las técnicas explicadas son muy profesionales."
                </p>
                <q-rating v-model="rating" max="5" size="1.2em" color="orange" readonly class="q-mt-sm" />
              </div>
            </q-card>
            
          </div>
          -->
        </div>

        <q-btn 
          class="hero-btn q-mt-md"
          label="VER MAS..." 
          no-caps 
          unelevated
          size="lg" 
          padding="12px 40px"
          :to="{ name: 'galeria-fotos'}"
        />
      </div>
    </section>

    

    <section class="bg-pale-pink q-py-xl">
      <div class="container text-center q-px-md">
        <h3 class="text-h4 text-weight-bolder text-dark q-mb-xl">Inscribete en mi Curso</h3>
        <h5 style="color: black">Quieres aprender a acomodar cejas y pestañas? No esperes más, inscribete a este curso que permite aprender estos conceptos</h5>
        
        <div class="row q-col-gutter-lg justify-center q-mb-xl">
          <div v-for="modulo in modulos" :key="modulo.titulo" class="col-xs-12 col-sm-6 col-md-3 ">
            <q-card flat class="module-card bg-white full-height">
              <q-img 
                :src="'https://picsum.photos/600/300?random=3'" 
                :ratio="16/9"
              />

              <q-card-section class="text-center">
                <div class="text-subtitle1 text-weight-bold q-mb-sm">
                  {{ modulo.titulo }}
                </div>
                <div class="text-caption text-grey-7">
                  {{ modulo.texto }}
                </div>
              </q-card-section>
            </q-card>
          </div>
        </div>

        <q-btn 
          class="hero-btn q-mt-md "
          label="MAS INFORMACIÓN" 
          no-caps 
          unelevated
          size="lg"
          :to="{ name: 'agendar-curso'}" 
          padding="12px 40px"
        />
      </div>
    </section>

    <section id="contact" class="bg-primary q-py-xl ">
      <div class="container q-px-md">
        <h3 class="text-h4 text-weight-bolder text-dark text-center q-mb-xl">Contacto</h3>
        
        <div class="row q-col-gutter-xl items-center">
          <div class="col-xs-12 col-md-5">
            <div class="q-gutter-md">
              
              <div class="row q-gutter-x-md justify-center items-center whatsapp-btn" @click="sendToSocialNetword('facebook')">
                <q-avatar size="45px" square>
                    <q-img src="../assets/logo_de_Facebook.png" />
                </q-avatar>

                <p style="font-weight: bold; color: white ; height: 10px; font-size: 18px">FACEBOOK</p>
              </div>

              <div class="row q-gutter-x-md justify-center items-center whatsapp-btn" @click="sendToSocialNetword('instagram')">
                <q-avatar size="45px" square>
                    <q-img src="../assets/instagram_logo_2022.svg.png" />
                </q-avatar>

                <p style="font-weight: bold; color: white ; height: 10px; font-size: 18px">INSTAGRAM</p>
              </div>

              <div class="row q-gutter-x-md justify-center items-center whatsapp-btn" @click="sendToSocialNetword('whatsapp')">
                <q-avatar size="45px" square>
                    <q-img src="../assets/WhatsApp_icon.png" />
                </q-avatar>

                <p style="font-weight: bold; color: white ; height: 10px; font-size: 18px">WHATSAPP</p>
              </div>

              <q-dialog v-model="confirm">
                <q-card style="min-width: 300px">
                  <q-card-section class="row items-center q-pb-none">
                    <div class="text-h6">Contacto</div>
                    <q-space />
                    <q-btn icon="close" flat round dense v-close-popup />
                  </q-card-section>

                  <q-card-section class="q-pa-md">
                    <q-input
                      readonly
                      filled
                      v-model="phoneNumber"
                      label="Número de teléfono"
                      mask="+##-###-#######"
                    >
                      <template v-slot:append>
                        <q-btn
                          round
                          dense
                          flat
                          icon="content_copy"
                          @click="copyToClipboard"
                        >
                          <q-tooltip>Copiar al portapapeles</q-tooltip>
                        </q-btn>
                      </template>
                    </q-input>
                  </q-card-section>

                </q-card>
              </q-dialog>

            </div>
          </div>
          <div class="col-xs-12 col-md-7 text-center">
            <q-card flat bordered class="bg-white map-card">
                <q-card-section class="full-height">
            
                <l-map
                  ref="map"
                  v-model:zoom="zoom"
                  :options="{ attributionControl: false }"
                  :center="[location.lat, location.lng]"
                  :use-global-leaflet="false"
                >
                  <l-tile-layer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    layer-type="base"
                    name="OpenStreetMap"
                  ></l-tile-layer>

                  <l-marker :lat-lng="[location.lat, location.lng]">
                    <l-popup>
                      <div class="text-subtitle2">{{ location.label }}</div>
                        <q-btn 
                          flat 
                          color="secondary" 
                          icon="share" 
                          label="Compartir" 
                          size="sm"
                          @click="shareLocation" 
                        />
                    </l-popup>
                  </l-marker>
                </l-map>
            
              </q-card-section>
            </q-card>
          </div>
        </div>
      </div>
    </section>

  </q-page>
</template>

<script setup>
import { ref, reactive } from 'vue'
import "leaflet/dist/leaflet.css";
import { LMap, LTileLayer, LMarker, LPopup } from "@vue-leaflet/vue-leaflet";
import L from 'leaflet';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import { copyToClipboard as quasarCopy, useQuasar } from 'quasar'
import { onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import db from '../db'

const tasaCambio = ref(36.50)

const $q = useQuasar();
const confirm = ref(false);
const phoneNumber = ref('+58-412-6944356')
const router = useRouter()

//en este onMounted, usamos la api de intersectionObserver, para detectar la seccion que esta en pantalla y colocarlo en la ruta sin recargar la pagina
//esto permitira que cuando colocamos la id de la seccion en la ruta, nos retornara a esa ruta
onMounted(async () => {
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 1.0 // Se activa cuando el 60% de la sección es visible
  }

  const observerCallback = (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const sectionId = entry.target.id
        // Actualizamos el hash en la URL sin crear una nueva entrada en el historial 
        // para evitar que el botón "atrás" se llene de hashes.
        router.replace({ hash: `#${sectionId}` })
      }
    })
  }

  const observer = new IntersectionObserver(observerCallback, observerOptions)

  //retornamos la tasa mediante una api

  try {
    const response = await fetch('https://ve.dolarapi.com/v1/dolares/oficial')
    const data = await response.json()
    
    // La API devuelve un objeto con la propiedad "promedio" o "valor"
    tasaCambio.value = data.promedio; 

  } catch (error) {
    console.error("Error obteniendo la tasa:", error)
  }

  onUnmounted(() => observer.disconnect())
})

function sendToSocialNetword(netword){
  const urlFacebook = "https://www.facebook.com/profile.php?id=100045450785609&locale=es_LA";
  const urlInstagram = "https://www.instagram.com/tomasalbertofernandezchacon/";

  // const for watsapp
  const phone = "584126944356"; 
  const message = encodeURIComponent("Hola, me gustaría solicitar información sobre los servicios.");

  const urlWhatsApp = `https://wa.me/${phone}?text=${message}`;
  
  if(netword == "facebook")
    window.open(urlFacebook, '_blank');
  else if(netword == "instagram")
    window.open(urlInstagram, '_blank');
  else if(netword == "whatsapp")
    window.open(urlWhatsApp, '_blank');

}

const copyToClipboard = () => {
  // Usamos la utilidad nativa de Quasar para copiar
  quasarCopy(phoneNumber.value)
}

//to use the leaflet icons 
let DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const location = ref({
  lat: 10.451182,
  lng: -64.147364,
  label: '¡Hola! Aquí esta el local.'
})

//to share the location
const shareLocation = async () => {
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${location.value.lat},${location.value.lng}`
  
  // 1. Intentar usar la Web Share API (Nativo en móviles) si se esta usando en un dispositivo mobil
  if($q.platform.is.mobile){
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Ubicación compartida',
          text: `Mira esta ubicación: ${location.value.label}`,
          url: mapUrl
        })

      } catch (error) {
        console.log('Error al compartir', error)
      }
    } else {
      // Fallback para navegadores móviles muy antiguos que no soportan share
      window.open(url, '_blank')
    } 
  }
  else {
    // 2. Fallback: copy to clipboard (portapapeles) or open window if it does not exist the navigator.share 
    window.open(mapUrl, '_blank')
  }
}

const zoom = ref(13); //to define the zoom;

const slide = ref(0);


const imagen = [
  { url: 'https://picsum.photos/400/500?random=12' },
  { url: 'https://picsum.photos/400/500?random=13' },
  { url: 'https://picsum.photos/400/500?random=14' },
  { url: 'https://picsum.photos/400/500?random=15' },
  { url: 'https://picsum.photos/400/500?random=16' },
  { url: 'https://picsum.photos/400/500?random=17' }
]

const modulos = [
  { icono: 'edit', titulo: 'Microblading', texto: 'Técnica de maquillaje semipermanente para cejas perfectas y naturales.' },
  { icono: 'brush', titulo: 'Laminado', texto: 'Tratamiento para diseñar, alisar y fijar el vello de las cejas rebeldes.' },
  { icono: 'visibility', titulo: 'Extensiones de Pestañas', texto: 'Técnicas avanzadas para aplicar extensiones pelo a pelo y dar volumen.' },
  { icono: 'face', titulo: 'Visajismo', texto: 'Estudio profundo de las facciones para un diseño totalmente personalizado.' }
]
</script>

<style lang="scss" scoped>
/* IMPORTACIÓN DE FUENTES 
  Caveat para texto estilo firma/pincel.
  Oswald para texto de impacto condensado.
*/
@import url('https://fonts.googleapis.com/css2?family=Caveat:wght@700&family=Oswald:wght@500;700&display=swap');

/* VARIABLES DE COLOR BASADAS EN EL DISEÑO */
$brand-purple: #9575cd;
$brand-purple-dark: #673ab7;
$brand-pink-light: #fce4ec;
$brand-pink-overlay: rgba(230, 180, 205, 0.65); /* Filtro de la imagen principal */

.container {
  max-width: 1200px;
  margin: 0 auto;
}

/* UTILIDADES DE COLOR */
.bg-pale-pink {
  background-color: $brand-pink-light;
}
.bg-purple-light {
  background-color: $brand-purple;
}

/* === 1. HERO SECTION === */
.hero-section {
  background-image: url('https://picsum.photos/1920/1080?random=1');
  background-size: cover;
  background-position: center;
  min-height: 85vh;
  width: 100%;
}
.hero-overlay {
  background: $brand-pink-overlay; /* El filtro rosado */
}
.hero-content h2{
  color: white;
  backdrop-filter: blur(0.1px) //it helps prevent it from being trapped by the pink background;
}
.font-brush {
  font-family: 'Caveat', cursive;
  font-size: 4.5rem;
  letter-spacing: 2px;
  transform: rotate(-3deg); /* Ligera inclinación para efecto natural */
}
.font-title {
  font-family: 'Oswald', sans-serif;
  font-size: 5.5rem;
  line-height: 1.1;
  letter-spacing: 3px;
  text-shadow: 2px 2px 8px rgba(0,0,0,0.2);
}
.hero-btn {
  background-color: rgba(109, 56, 161, 0.85); /* Botón lila semi-transparente */
  color: white;
  font-weight: bold;
  border-radius: 8px;
  backdrop-filter: blur(4px);
}

.know-more{
  background-color: #a479ee;
  //max-width: 1340px;
  //margin: 0 auto
}
.text-know-more{
  color: $white-parra
}

/* === 2. MÓDULOS === */
.module-card {
  border-radius: 16px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.05);
  transition: transform 0.3s ease;
  &:hover {
    transform: translateY(-5px);
  }
}

/* === 3. PERFIL === */
.profile-img-wrapper {
  padding-right: 20px;
  padding-bottom: 20px;
}
.profile-bg-offset {
  top: 20px;
  left: 20px;
  right: 0;
  bottom: 0;
  background-color: $brand-pink-light;
  border: 2px solid $brand-purple;
  border-radius: 8px;
  z-index: 0;
}

/* === 4. TESTIMONIOS === */
.testimonial-card {
  background-color: #e6d7e6; /* Tono morado muy suave */
  border-radius: 16px;
  margin-top: 40px; /* Espacio para el avatar sobresaliente */
}
.testimonial-avatar {
  left: 50%;
  transform: translateX(-50%);
  top: -35px; /* Mitad de la altura del avatar hacia arriba */
  border: 4px solid white;
}

/* === 5. CONTACTO === */
.whatsapp-btn {
  background-color: #8c60a8;
  color: white;
  border-radius: 25px;
  padding: 15px 15px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.whatsapp-btn:hover{
  background-color: #b791cf;
}


.map-card {
  border-radius: 12px;
  overflow: hidden;
  width: 100%; height: 250px
}

.price-section-card {
  background: transparent;
  width: 100%;
}

/* Estilo para separar los items visualmente si están en grid */
.item-border {
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}

.price-container {
  min-width: 140px;
}

/* Ajuste para que se vea bien en pantallas muy anchas */
.container-fluid {
  max-width: 1200px;
  margin: 0 auto;
}

/* MEDIA QUERIES PARA MÓVILES */
@media (max-width: $breakpoint-sm-max) {
  .font-brush { font-size: 3rem; }
  .font-title { font-size: 3.5rem; }
  .profile-img-wrapper { padding: 0; margin-bottom: 20px; }
  .profile-bg-offset { display: none; } /* Ocultar el recuadro desfasado en móvil por limpieza visual */
}
</style>