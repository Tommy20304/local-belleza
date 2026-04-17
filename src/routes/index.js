import { createRouter, createWebHistory} from "vue-router";
import home from "../pages/home.vue";
import mainLayout from "../layouts/mainLayout.vue";

const router = createRouter({
    history: createWebHistory(),
    routes: [{
        path: "/", 
        // Aquí le decimos que use el MainLayout
        component: mainLayout,
        children: [
            // Todas estas páginas se renderizarán DENTRO del q-page-container del layout
            { path: '', name: "home", component: home,}
        ]
    },
   ]
})

export default router;