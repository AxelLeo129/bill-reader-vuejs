import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router' // ✅ Ruta corregida
import './style.css'

//Font Awesome Imports

import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faFileInvoiceDollar, faArrowUpFromBracket, faPlus, faSignOut, faInfoCircle, faTimesCircle, faNotdef, faPaperPlane, faArrowLeft, faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { faFacebook, faInstagram } from '@fortawesome/free-brands-svg-icons'

//Iconos a Utilizar
library.add(faFileInvoiceDollar);
library.add(faArrowUpFromBracket);
library.add(faPlus);
library.add(faSignOut);
library.add(faInfoCircle);
library.add(faTimesCircle);
library.add(faNotdef);
library.add(faFacebook);
library.add(faInstagram);
library.add(faPaperPlane);
library.add(faArrowLeft);
library.add(faArrowRight);

const app = createApp(App)

app.use(router)

app.component('font-awesome-icon', FontAwesomeIcon)
app.mount('#app')
