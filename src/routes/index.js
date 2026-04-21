import { createRouter, createWebHistory} from "vue-router";
import home from "../pages/home.vue";
import mainLayout from "../layouts/mainLayout.vue";
import PhotoGallery from "../pages/photoGallery.vue";
import AgendarCita from "../pages/agendarCita.vue";
import AgendarCurso from "../pages/agendarCurso.vue";

const router = createRouter({
    history: createWebHistory(),
    routes: [{
        path: "/", 
        // Aquí le decimos que use el MainLayout
        component: mainLayout,
        children: [
            // Todas estas páginas se renderizarán DENTRO del q-page-container del layout
            { path: '', name: "home", component: home,},
            { path: 'galeria-fotos', name: "galeria-fotos", component: PhotoGallery},
            { path: 'agendar-cita', name: "agendar-cita", component: AgendarCita},
            { path: 'agendar-curso', name: "agendar-curso", component: AgendarCurso},
        ]
    },
   ],
   scrollBehavior(to, from, savedPosition) { //habilita a opcion de desplazarse a una seccion especifica de una ruta
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth', // Opcional: hace que el scroll sea fluido
      }
    }
    return { top: 0 }
  },
})

export default router;