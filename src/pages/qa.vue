<template>
    <loader v-if="loading" />
    <AgeGateOverlay />
    <div :class="['w-full h-screen bg-cover bg-center']" :style="{ backgroundImage: backgroundImage }">
      <div class="w-full h-full flex items-center justify-center font-gobold">
        <div class="bg-black/70 rounded-lg w-[92%] max-w-4xl overflow-y-auto text-white mt-12 md:mt-0 h-[60%] z-[15] m-4">
          <div class="bg-black sticky top-0 z-20 pb-4 pt-3">
            <h1 class="text-2xl font-bold pt-2 text-center">Preguntas y respuestas</h1>
            <div class="flex items-center justify-center gap-2 mt-2">
              <button @click.prevent="showModal = true;" class="text-center text-lime-400 underline hover:text-lime-300 transition font-bold">
                ¿Necesitás ayuda? Contactá a soporte
              </button>
            </div>
          </div>
          <div class="p-6 text font-gobold font-light">
            <p class="text-green-600"><strong>1. ¿Cómo participo en la promoción?</strong></p>
            <p>Compra un six pack de nuestras cervezas participantes, sube una foto legible de tu factura en esta página y recibe un código de participación por cada six pack válido.</p>
            <br>
            <p class="text-green-600"><strong>2. ¿Qué cervezas participan en la promoción?</strong></p> 
            <p>Puedes participar en la compra de Cerveza Monte Carlo premium y Monte Carlo bajo cero con un mínimo de 6 unidades.</p>
            <br>
            <p class="text-green-600"><strong>3. ¿Puedo subir más de una factura?</strong></p> 
            <p>¡Sí! Puedes subir tantas facturas como quieras, siempre que cumplan con los requisitos (compra válida de al menos un six pack).</p>
            <br>
            <p class="text-green-600"><strong>4. ¿Recibo un código por cada factura?</strong></p> 
            <p>Recibes un código por cada six pack válido que esté claramente registrado en tu factura. Si compraste más de uno en la misma factura, recibirás más códigos.</p>
            <br>
            <p class="text-green-600"><strong>5. ¿Qué pasa si la foto de mi factura no es clara?</strong></p> 
            <p>Si la imagen no se puede verificar automáticamente, tu factura será enviada a revisión manual. Un miembro del equipo la evaluará y te notificaremos si fue aceptada o rechazada.</p>
            <br>
            <p class="text-green-600"><strong>6. ¿Cuánto tarda la revisión manual?</strong></p> 
            <p>La revisión puede tardar entre 24 y 72 horas hábiles. Te enviaremos un correo o notificación con el resultado.</p>
            <br>
            <p class="text-green-600"><strong>7. ¿Qué debe verse claramente en la foto de la factura?</strong></p> 
            <p>La imagen debe mostrar:</p>
            <ul>
              <li>Número de serie</li>
              <li>Fecha de compra</li>
              <li>Productos comprados (con la marca participante visible)</li>
              <li>Cantidad del producto (un six pack o 6 unidades)</li>
            </ul>
            <br>
            <p class="text-green-600"><strong>8. ¿Dónde recibo mis códigos de participación?</strong></p> 
            <p>Una vez validada tu factura, recibirás tus códigos por correo electrónico y directamente en tu perfil.</p>
            <br>
            <p class="text-green-600"><strong>9. ¿Qué hago con mis facturas?</strong></p> 
            <p>Guárdalos bien. Si resultas ser ganador se te solicitará la factura.</p>
            <br>
            <p class="text-green-600"><strong>10. ¿Cuánto tiempo tendré para participar?</strong></p> 
            <p>Podrás participar del 15 julio al 15 septiembre de 2025.</p>
            <br>
          </div>
          <div class="my-6 flex justify-center">
              <button @click="acceptTerms" class="py-2 px-6 rounded-full font-bold bg-green-600 hover:bg-green-700 text-white">
                Regresar
              </button>
          </div>
        </div>
      </div>
    </div>
    <Modal v-model="showModal" :showCancel="false">
    <div class="text-center">
        <form @submit.prevent="handleSupport" class="mt-6 text-white text-left">
            <div class="mb-4">
                <h4 class="text-4xl text-center mb-10 text-white font-gobold">
                    Soporte
                </h4>
            </div>
            <div class="mb-4">
                <label class="block font-semibold font-gobold">Nombre</label>
                <input v-model="name" type="text" class="w-full border px-4 py-2 rounded bg-black/50 text-white" @blur="v$.name.$touch" />
                <p v-if="v$.name.$error" class="text-red-500 text-xs mt-1 font-gobold">Campo requerido</p>
            </div>

            <div class="mb-4">
                <label class="block font-semibold font-gobold">Correo electrónico</label>
                <input v-model="email" type="text" class="w-full border px-4 py-2 rounded bg-black/50 text-white" @blur="v$.email.$touch" />
                <span v-if="v$.email.$dirty && v$.email.required.$invalid" class="text-red-500 text-xs font-gobold">Campo requerido</span>
                <span v-if="v$.email.$dirty && v$.email.email.$invalid" class="text-red-500 text-xs font-gobold">Ingresa un email inválido</span>
            </div>

            <div class="mb-4">
                <label class="block font-semibold font-gobold">Comentario</label>
                <textarea v-model="question" type="text" class="w-full border px-4 py-2 rounded bg-black/50 text-white" @blur="v$.question.$touch" rows="3"></textarea>
                <p v-if="v$.question.$error" class="text-red-500 text-xs mt-1 font-gobold">Campo requerido</p>
            </div>

          <div class="buttons">
            <button type="submit" style="margin-right: 0.5rem;" class="mt-5 bg-green-600 px-6 py-2 rounded-full text-white font-gobold hover:bg-green-700 transition">
              Enviar
            </button>
            <button style="margin-right: 0.5rem;" @click="showModal = false;" class="mt-5 bg-red-600 px-6 py-2 rounded-full text-white font-gobold hover:bg-red-700 transition">Cerrar</button>
          </div>
        </form>
    </div>
  </Modal>
  <AgeGateBottom />
  <Footer></Footer>
</template>

<script setup>
import Footer from '../components/Footer.vue'
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import AgeGateOverlay from '../components/AgeGateOverlay.vue'
import Modal from '../components/Modal.vue'
import { required, email as emailVerification, maxLength } from '@vuelidate/validators'
import useVuelidate from '@vuelidate/core'
import Loader from '../components/Loader.vue'
import AgeGateBottom from '../components/AgeGateBottom.vue'
import Swal from 'sweetalert2'
import { laravelApi } from '../services/api'

const router = useRouter();
const backgroundImage = ref('');
const showModal = ref(false);
const question = ref("");
const email = ref("");
const name = ref("");
const loading = ref(false);

const rules = {
    question: { required, maxLength: maxLength(250) },
    email: { required, email: emailVerification },
    name: { required }
}

const v$ = useVuelidate(rules, { question, email, name });

const setBackground = () => {
  backgroundImage.value = window.innerWidth < 768 ? "url('/src/assets/mobile-bg.jpg')" : "url('/src/assets/desktop-bg.jpg')";
}

onMounted(() => {
  setBackground()
  window.addEventListener('resize', setBackground)
})

const handleSupport = async () => {
  loading.value = true;
  try {
    await laravelApi.post('/api/zendesk/comment/ticket', {
      email: email.value,
      name: name.value,
      question: question.value
    });
    email.value = "";
    name.value = "";
    question.value = "";
    showModal.value = false;
    loading.value = false;
    Swal.fire({
      icon: 'success',
      title: 'Tu duda a sido notificada al soporte, revisa tu correo electrónico para dar seguimiento.',
      confirmButtonText: 'Aceptar'
    });
  } catch (err) {
    console.log(err)
    loading.value = false;

    if (err.response?.data?.errors) {
      const errores = Object.values(err.response.data.errors).flat().join('\n');

      Swal.fire('Error de validación', errores, 'error');
    } else {
      Swal.fire('Error', err.response?.data?.message || err.message || 'Error inesperado', 'error');
    }
  }
}

const acceptTerms = () => {
  router.back();
}
</script>

<style scoped>
div::-webkit-scrollbar {
  width: 8px;
}
div::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.3);
  border-radius: 4px;
}

</style>
