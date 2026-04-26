import { createRouter, createWebHistory} from "vue-router";
import home from "../pages/home.vue";
import mainLayout from "../layouts/mainLayout.vue";
import PhotoGallery from "../pages/photoGallery.vue";
import AgendarCita from "../pages/agendarCita.vue";
import AgendarCurso from "../pages/agendarCurso.vue";
import AdministratorLayout from "../layouts/administratorLayout.vue";
import AdministratorLogin from "../pages/administratorLogin.vue";
import ChangePrices from "../pages/changePrices.vue";
import AdminHome from "../pages/adminHome.vue";
import AddService from "../pages/manageService.vue";
import db from "../db";
import ManageService from "../pages/manageService.vue";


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
    {
      path: "/admin", 
      component: AdministratorLayout,
      children: [
        { path: 'login', name: "login", component: AdministratorLogin},
        { path: 'changePrices', name: "changePrices", component: ChangePrices},
        { path: 'admin-home', name: "adminHome", component: AdminHome},
        { path: 'manage-service', name: "manageService", component: ManageService}
      ]
    }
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

router.beforeEach((to, from, next) => {

  // 1. Revisamos si el key del navagador es correcto
  const isAuthenticated = localStorage.getItem('key') == db.claveAcceso;
 
  // 2. Si intentamos ir a la ruta de cambio de precios y el usuario NO está autenticado

  if (to.name === 'changePrices' && !isAuthenticated) {
    // Lo redirigimos al login
    return next('/admin/login');
  } 
  // 3. Si el usuario ya está logueado e intenta ir al login, lo mandamos al home
  else if (to.name === 'login' && isAuthenticated) {
    return next('/');
  }
  
  // 4. En cualquier otro caso, dejamos que pase
  else {
    next();
  }

});

export default router;