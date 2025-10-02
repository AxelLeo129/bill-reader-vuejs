<script setup>
/**
 * @file register.vue
 * @description Componente de registro de usuario con validaciones, carga de factura, validación OCR vía Flask y registro final en Laravel.
 */

import { ref, nextTick, computed, onMounted } from 'vue';
import { laravelApi, flaskApi } from '../services/api';
import Swal from 'sweetalert2';
import { useRouter } from 'vue-router';
import Loader from '../components/Loader.vue';
import Modal from '../components/Modal.vue';
import useVuelidate from '@vuelidate/core'
import { required, email as emailVerification, minLength, sameAs, numeric, helpers } from '@vuelidate/validators'
import Footer from '../components/Footer.vue';
import AgeGateOverlay from '../components/AgeGateOverlay.vue'
import AgeGateBottom from '../components/AgeGateBottom.vue'

const name = ref('');
const email = ref('');
const password = ref('');
const password_confirmation = ref('');
const age = ref('');
const dpi = ref('');
const phone = ref('');
const visa = ref('');
const isLoading = ref(false);
const showModal = ref(false);
const showGuide = ref(false);
const fileInput = ref(null);
const imagePreview = ref(null);
const loadingText = ref("");
const showQuestion = ref(false);
const terms = ref(false);
const termsAccepted = ref(false)

// --- Validaciones personalizadas
/**
 * Valida que el nombre contenga solo letras, espacios y tildes.
 */
const onlyLetters = helpers.withMessage(
  'El nombre solo puede contener letras y espacios',
  value => /^[A-Za-zÁÉÍÓÚÜáéíóúüÑñ\s]+$/.test(value)
)

/**
 * Valida que un campo tenga exactamente la longitud indicada.
 * @param {number} length - Longitud requerida
 */
const exactLength = (length) => helpers.withMessage(`Debe tener exactamente ${length} dígitos`, value => (value || '').length === length)



/** Valida que solo se ingresen números */
const onlyNumbers = helpers.withMessage('Solo se permiten números', value => /^[0-9]+$/.test(value || ''))

const validateAge = helpers.withMessage('Solo mayores a 21 años', value => value >= 21);

const rules = {
  name: { required, onlyLetters },
  email: { required, email: emailVerification },
  password: { required, minLength: minLength(6) },
  password_confirmation: { required, minLength: minLength(6), sameAsPassword: sameAs(password) },     
  age: { required, numeric, validateAge },
  dpi: { required, onlyNumbers, exactLength: exactLength(13) },
  phone: { required, onlyNumbers, exactLength: exactLength(8) },
  visa: { required }
}

// --- Activar Vuelidate
const v$ = useVuelidate(rules, {
  name,
  email,
  password,
  password_confirmation,
  age,
  dpi,
  phone,
  visa
});

const isFormReady = computed(() => {
  return (
    v$.value.$dirty &&
    !v$.value.$invalid &&
    termsAccepted.value
  )
})


const router = useRouter();

onMounted(() => {
  const hideTermsConditions = localStorage.getItem('hideTermsConditions');
  if(!hideTermsConditions) terms.value = true;
}) 

/**
 * Valida si la imagen subida es una factura usando IA vía API Flask.
 * @param {string} base64Image - Imagen en base64
 * @returns {Promise<boolean>} `true` si es factura válida
 */
const validateInvoiceWithOpenAI = async (base64Image) => {
  try {
    loadingText.value = "Verificando si la imagen es una factura válida...";
    isLoading.value = true;
    const res = await flaskApi.post('/api/validate-invoice', { image: base64Image });
    return res.data?.isInvoice;
  } catch (error) {
    fileInput.value.value = '';
    imagePreview.value = null;
    console.error('Error al validar con OpenAI:', error);
    return false;
  } finally {
    isLoading.value = false;
  }
};

const handleRegister = () => {
  Swal.fire({
    title: "¿Estás seguro de guardar esta información?",
    text: "La información ingresada se usará para verficar tu identidad.",
    icon: "question",
    showCancelButton: true,
    confirmButtonColor: "#0b9e51",
    cancelButtonColor: "#5b6670",
    confirmButtonText: "Aceptar",
    cancelButtonText: "Cancelar"
  }).then((result) => {
    if (result.isConfirmed) {
      setTimeout(() => {
        showQuestion.value = true;
      }, 200);
    }
  })
}

/**
 * Envía el formulario de registro al backend.
 * Incluye procesamiento de factura y registro del usuario.
 */
const register = async (isInvoice = true) => {
  if (isInvoice) loadingText.value = "Verificando si la imagen es una factura válida...";
  else loadingText.value = "Registrando usuario...";
  isLoading.value = true;

  try {
    let response = null;

    if (isInvoice) {
      response = await flaskApi.post('/api/process-invoice', { image: imagePreview.value });
    }

    const registerBody = {
      name: name.value,
      email: email.value,
      password: password.value,
      age: age.value,
      dpi: dpi.value,
      phone: phone.value,
      send: true,
      ticket_id: ""
    };

    if (isInvoice) {
      registerBody.invoice_no = response.data.invoice_number;
      registerBody.codes_to_generate = response.data.codes_to_generate;

      if (!registerBody.invoice_no || registerBody.invoice_no === '0000000000') {
        fileInput.value.value = '';
        imagePreview.value = null;
        throw new Error("Factura no legible, por inténtalo con una imágen más clara.");
      }

      let ticket = "";

      if (response.data.product_type === 'ninguno' || response.data.codes_to_generate == 0) {
        loadingText.value = "Factura inválida. Enviando ticket de soporte...";
        const rz = await laravelApi.post('/api/zendesk/ticket', {
          name: name.value,
          email: email.value,
          originalImageUrl: response.data.original_url,
          processedImageUrl: response.data.image_url
        });
        ticket = rz.data.ticket_id.toString();
        registerBody.send = false;
        loadingText.value = "Registrando usuario...";
      } else loadingText.value = "Factura válida. Registrando usuario...";
      registerBody.ticket_id = ticket;
      registerBody.url = response.data.original_url;
    } else {
      registerBody.send = false;
    }

    const res = await laravelApi.post('/api/register', registerBody);
    const { user, token } = res.data;

    if (user && token) {
      localStorage.setItem('token', token);
      localStorage.setItem('role', user.role);
      loadingText.value = "Redirigiendo...";
      isLoading.value = false;

      // Generar mensaje con HTML
      let titleHtml = ``;
      let icon = "";
      let swalHtml = `
        <div style="text-align: center; font-size: 15px;">
          <p>Tu cuenta fue creada correctamente 🎉</p>
      `;

      if (isInvoice) {
        if (registerBody.send === false) {
          // Factura enviada a revisión
          icon = "warning";
          titleHtml = `<h1 style="margin-top: 10px; color: #eab308;">Tu factura fue enviada a revisión.</h1>`;
          swalHtml += `
            <p>Recibirás noticias por correo o WhatsApp si la factura es válida o no.</p>
          `;
        } else {
          // Factura válida
          icon = "success";
          titleHtml = `<h1 style="margin-top: 10px; color: #16a34a;">¡Factura válida!</h1>`;
          swalHtml += `
            
            <p>Recibirás un código por cada Sixpack en la factura registrada.</p>
          `;
        }

        swalHtml += `
          <p style="margin-top: 10px;">📌 <em>Recuerda guardar tu factura física o digital. Es necesaria para reclamar tu premio si resultas ganador.</em></p>
        `;
      }

      swalHtml += `</div>`;

      Swal.fire({
        icon,
        title: titleHtml,
        html: swalHtml,
        confirmButtonText: 'Aceptar'
      });

      router.push('/home');
    } else {
      throw new Error('Respuesta inesperada del servidor');
    }

  } catch (err) {
    isLoading.value = false;
    fileInput.value.value = '';
    imagePreview.value = null;
    if (err.response?.data?.errors) {
      const errores = Object.values(err.response.data.errors).flat().join('\n');
      Swal.fire({ icon: 'error', title: '¡Ocurrió un error!', text: errores });
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: err.response?.data?.message || err.message || 'Algo salió mal',
      });
    }
  }
};


/**
 * Activa la subida de imagen. Si no ha visto la guía, muestra modal educativo.
 */
const triggerImageUpload = () => {
  const hideInstructions = localStorage.getItem('hideInstructions');
  if(!hideInstructions) {
    isLoading.value = true;
    showGuide.value = true;
    setTimeout(() => isLoading.value = false, 1000);
  }
  else nextTick(openFileDialog);
};

const handleUploadFromQuestionModal = () => {
  showQuestion.value = false;
  nextTick(() => triggerImageUpload());
};

/**
 * Abre el selector de archivos.
 */
const openFileDialog = () => {
  fileInput.value?.click();
};

const handleCloseGuideAndUpload = () => {
  showGuide.value = false;
  nextTick(() => openFileDialog());
};

/**
 * Maneja la imagen seleccionada, la convierte a base64 y la valida como factura.
 * @param {Event} event - Evento `change` del input file
 */
const handleImageChange = async (event) => {
  const file = event.target.files[0];
  if (!file) {
    await nextTick()
    fileInput.value?.click();
    return
  }

  const reader = new FileReader();
  reader.onload = async (e) => {
    const base64 = e.target.result;
    const isValid = await validateInvoiceWithOpenAI(base64);

    if (!isValid) {
      Swal.fire('Factura no válida', 'La imagen seleccionada no parece ser una factura legible.', 'error');
      fileInput.value.value = '';
      imagePreview.value = null;
      return;
    }

    imagePreview.value = base64;
    showModal.value = true;
    localStorage.setItem('hideInstructions', JSON.stringify(true));

  };
 
  reader.readAsDataURL(file);
};

const handleRegisterWithoutInvoice = async () => {
  showQuestion.value = false;
  await nextTick(); // si querés asegurar el DOM
  register(false);
};

const goToInstructions = () => {
  router.push('/landing');
}

const handleRetryUpload = () => {
  showModal.value = false;
  nextTick(() => openFileDialog());
};

const handleAcceptInvoice = () => {
  showModal.value = false;
  nextTick(() => register());
};

const handleVisaChange = () => {
  if (visa.value === 'no') {
    Swal.fire({
      icon: 'warning',
      title: 'Visa requerida',
      text: 'Para participar necesitas contar con visa americana vigente con al menos 6 meses de validez.',
      confirmButtonText: 'Entendido'
    });
  }
};

const isPdf = computed(() => {
  return imagePreview.value?.startsWith('data:application/pdf');
});

</script>

<template>
  <Loader v-if="isLoading" :text="loadingText" />

  <div class=" h-screen overflow-hidden flex flex-row z-100 items-center justify-center md:flex-col register-container text-white">
    <AgeGateOverlay/>

    <div class="bg-black/50 lg:-mt-10 md:mt-40 md:p-10 p-5 rounded-xl md:w-[90%] lg:w-[40%] w-[75%] md:h-[60%] h-[60%] max-w-md md:max-w-2xl overflow-y-auto max-height">
      <div class="md:flex-row md:space-x-4 space-y-6 md:space-y-0">
        <h2 class="md:text-5xl text-4xl text-center mb-5 text-white font-gobold">
          REGISTRARSE
        </h2>

        <form @submit.prevent="handleRegister">
          <div class="grid grid-cols-1 md:grid-cols-2  md:gap-6 gap-5">
            <div class="w-full">
              <label class="label block font-gobold">NOMBRE COMPLETO</label>
              <input v-model="name" type="text"  class="input" @blur="v$.name.$touch()" @input="v$.name.$touch()" />
              <span v-if="v$.name.$dirty && v$.name.required.$invalid" class="text-red-400 text-xs mt-1 block font-gobold">Campo requerido</span>
              <span v-if="v$.name.$dirty && v$.name.onlyLetters?.$invalid" class="text-red-400 text-xs font-gobold">Solo letras, espacios y tildes</span>
            </div>

            <div class="w-full">
              <label class="label">EMAIL</label>
              <input v-model="email" type="email"  class="input" @blur="v$.email.$touch()" @input="v$.email.$touch()" />
              <span v-if="v$.email.$dirty && v$.email.required.$invalid" class="text-red-400 text-xs font-gobold">Campo requerido</span>
              <span v-if="v$.email.$dirty && v$.email.email.$invalid" class="text-red-400 text-xs font-gobold">Ingresa un email inválido</span>
            </div>

            <div class="flex flex-col">
              <label class="label">CONTRASEÑA</label>
              <input v-model="password" @blur="v$.password.$touch()" type="password"  class="input" @input="v$.password.$touch()" />
              <span v-if="v$.password.$dirty && v$.password.required.$invalid" class="text-red-400 text-xs font-gobold">Campo requerido</span>
              <span v-if="v$.password.$dirty && v$.password.minLength.$invalid" class="text-red-400 text-xs font-gobold">Mínimo 6 caracteres</span>
            </div>

            <div class="flex flex-col">
              <label class="label">CONFIRMAR CONTRASEÑA</label>
              <input v-model="password_confirmation" type="password"  class="input" @blur="v$.password_confirmation.$touch()" @input="v$.password_confirmation.$touch()" />
              <span v-if="v$.password_confirmation.$dirty && v$.password_confirmation.required.$invalid" class="text-red-400 text-xs font-gobold">Campo requerido</span>
              <span v-if="v$.password_confirmation.$dirty && v$.password_confirmation.minLength.$invalid" class="text-red-400 text-xs font-gobold">Mínimo 6 caracteres</span>
              <span v-if="v$.password_confirmation.$dirty && v$.password_confirmation.sameAsPassword.$invalid" class="text-red-400 text-xs font-gobold">Las constraseñas no coinciden</span>
            </div>

            <div class="flex flex-col">
              <label class="label">EDAD</label>
              <input v-model="age" type="number"  class="input" @blur="v$.age.$touch()" @input="v$.age.$touch()" />
              <span v-if="v$.age.$dirty && v$.age.required.$invalid" class="text-red-400 text-xs">Campo requerido</span>
              <span v-if="v$.age.$dirty && v$.age.numeric.$invalid" class="text-red-400 text-xs">Debe ser un número</span>
              <span v-if="v$.age.$dirty && v$.age.validateAge.$invalid" class="text-red-400 text-xs">Debes ser mayor de edad</span>
            </div>

            <div class="flex flex-col">
              <label class="label">DPI</label>
              <input v-model="dpi" type="text" maxlength="13"  class="input" @blur="v$.dpi.$touch()" @input="v$.dpi.$touch()" />
              <span v-if="v$.dpi.$dirty && v$.dpi.required.$invalid" class="text-red-400 text-xs">Campo requerido</span>
              <span v-if="v$.dpi.$dirty && v$.dpi.onlyNumbers.$invalid" class="text-red-400 text-xs">Solo números</span>
              <span v-if="v$.dpi.$dirty && v$.dpi.exactLength.$invalid" class="text-red-400 text-xs">Debe tener 13 dígitos</span>
            </div>

            <div class="flex flex-col">
              <label class="label">TELÉFONO</label>
              <div class="flex items-center bg-white/10 rounded-full overflow-hidden">
                <span class="px-2 py-1 text-white bg-white/20 font-bold">+502</span>
                <input
                  v-model="phone"
                  @blur="v$.phone.$touch()"
                  maxlength="8"
                  @input="v$.phone.$touch()"
                  type="text"
                  class="input"
                />
              </div>
              <span v-if="v$.phone.$dirty && v$.phone.required.$invalid" class="text-red-400 text-xs">Campo requerido</span>
              <span v-if="v$.phone.$dirty && v$.phone.onlyNumbers.$invalid" class="text-red-400 text-xs">Solo números</span>
              <span v-if="v$.phone.$dirty && v$.phone.exactLength.$invalid" class="text-red-400 text-xs">Debe tener 8 dígitos</span>
            </div>

            <div class="flex flex-col">
              <label class="block font-semibold mb-2">¿Cuentas con visa americana?</label>
              <div class="flex gap-4 mb-4">
                <label class="flex items-center gap-2 cursor-pointer">
                  <input type="radio" v-model="visa" value="yes" @blur="v$.visa.$touch()" @input="v$.visa.$touch()" @change="handleVisaChange"/>
                  Sí
                </label>
                <label class="flex items-center gap-2 cursor-pointer">
                  <input type="radio" v-model="visa" value="no" @blur="v$.visa.$touch()" @input="v$.visa.$touch()" @change="handleVisaChange"/>
                  No
                </label>
              </div>
              <span v-if="v$.visa.$dirty && (v$.visa.required.$invalid || visa == 'no')" class="text-red-400 text-xs">Campo requerido</span>
            </div>
          </div>

          <div class="col-span-full w-full flex flex-col items-center justify-center mt-4 gap-2">

            <div class="check flex gap-2 items-center font-gobold">
              <input type="checkbox" v-model="termsAccepted" />
              <label for="Check">Acepto los
                <a href="https://monte-carlo-bills.s3.us-east-2.amazonaws.com/assets/T%C3%A9rminos+y+Condiciones+-+Promoci%C3%B3n+Cerveza+Monte+Carlo++2025.pdf" target="_blank" class="text-white hover:text-blue-700 underline">Términos y Condiciones</a>
              </label>
            </div>

            <div>
              <button :disabled="!isFormReady || visa == 'no'" type="submit" class="disabled:bg-red-400 Z-100 btn-registrarse bg-red-600 px-6 py-2 rounded-full text-white font-gobold hover:bg-red-700 transition">
                CREAR CUENTA
              </button>
            </div>

            <p class="text-sm font-gobold text-center mt-4 text-white tracking-wider hover:text-blue-700">
              <a href="#" @click.prevent="goToInstructions" class="underline hover:text-white">
                ¡Entérate cómo participar!
              </a>
            </p>
          </div>

          <input ref="fileInput" type="file" accept="image/*,.pdf" class="hidden" @change="handleImageChange" />

          <!-- 🧾 Modal educativo -->
          <Modal v-model="showGuide">
            <h1 class="text-white text-4xl md:text-5xl font-gobold mb-2">SUBIR FACTURA</h1>
            <div class="text-center flex flex-col md:flex-row gap-4 md:gap-16 h-sreen items-center">
              <div class="">
                <img style="width: 20rem;" src="../assets/images/example-invoice.png" alt="Ejemplo de factura" class="rounded  mx-auto max-w-full" />
              </div>

              <div class="flex flex-col items-center justify-center text-center"  >
                <p class="text-white font-gobold text-md  md:text-2xl">PARA QUE LA FACTURA SEA VÁLIDA REVISA <br> QUE CONTENGA LO SIGUIENTE</p>
                <button @click="handleCloseGuideAndUpload" class="mt-4 bg-blue-600 px-6 py-2 rounded-full text-white font-gobold hover:bg-blue-700 transition">
                  Entendido / Subir factura
                </button>
                <button @click="showGuide = false" class="mt-3 text-sm text-gray-300 bg-red-600 py-2 px-6 rounded-full font-gobold hover:bg-red-800">
                  Cerrar
                </button>
              </div>
            </div>
          </Modal>

          <!-- 🧾 Modal pregunta -->
          <Modal v-model="showQuestion" :showCancel="false">
            <div class="text-center">
              <h3 class="text-xl text-white font-bold mb-4">Sube tu factura</h3>
              <p class="text-white mt-4 text-sm">Puedes subir tu factura más tarde</p>
              <div class="buttons">
                <button style="margin-right: 0.5rem;" @click="handleUploadFromQuestionModal" class="mt-5 bg-green-600 px-6 py-2 rounded-full text-white font-gobold hover:bg-green-700 transition">Subir Factura</button>
                <button style="margin-left: 0.5rem;" class="mt-5 btn-registrarse bg-blue-600 px-6 py-2 rounded-full text-white font-gobold hover:bg-blue-700 transition" @click="handleRegisterWithoutInvoice">Hacerlo más tarde</button>
              </div>
            </div>
          </Modal>

          <!-- 📤 Modal de previsualización -->
          <Modal v-model="showModal">
            <h1 class="text-white text-4xl md:text-5xl font-gobold mb-5">CONFIRMAR FACTURA</h1>
            <div class="text-center flex flex-col md:flex-row gap-4 md:gap-16 h-screen items-center">

              <!-- FACTURA MOSTRADA -->
              <div>
                <div v-if="isPdf">
                  <iframe :src="imagePreview" class="rounded shadow mx-auto max-w-full w-80 h-[500px]" frameborder="0"></iframe>
                </div>
                <div v-else class="max-h-[70vh] overflow-y-auto w-80 rounded mx-auto">
                  <img :src="imagePreview" alt="Factura subida" class="rounded mx-auto max-w-full" style="width: 20rem;" />
                </div>
              </div>

              <!-- ACCIONES Y TEXTO -->
              <div class="flex flex-col items-center justify-center text-center">

                <p class="text-white font-gobold text-sm md:text-1xl mb-3">
                  ¿Quieres registrar esta factura?<br>
                  Si no es correcta, puedes seleccionar otra imagen o volver a tomar la foto.
                </p>

                <button @click="handleRetryUpload" class="bg-blue-500 text-white px-6 py-2 rounded-full font-gobold hover:bg-blue-600 transition">
                  Cambiar factura
                </button>

                <button @click="handleAcceptInvoice" class="mt-3 bg-green-600 text-white px-6 py-2 rounded-full font-gobold hover:bg-green-700 transition">
                  Guardar esta factura
                </button>

              </div>
            </div>
          </Modal>
        </form>
      </div>
  </div>
  <AgeGateBottom/>
</div>
<Footer />
</template>

<style scoped>
.sticky {
  background-color: black;
  position: sticky;
}

.bottom {
  bottom: 0;
}

.buttons {
  display: flex;
  justify-content: center;
}

.label {
  font-family: 'gobold';
}
.input {
  width: 100%;
  padding: 0.3rem;
  border-radius: 10rem;
  background-color: rgba(255, 255, 255, 0.2);
  color: white;
  border: none;
  outline: none;
}

.mr-25 {
  margin-right: 10rem;
}

@media (min-width: 1024px) {
  
  .register-container {
    align-items: center;
  }
}
@media only screen and (min-width: 377px) and (max-width: 1023px) {
  .margins {
    margin-top: 7rem;
    margin-bottom: 5rem;
  }
  
  .max-height {
    max-height: 85vh;
  }

  .mt-25 {
    margin-top: 3.5rem;
  }

  .mr-25 {
    margin-right: 0 !important;
  }
}

@media only screen and (max-width: 376px) {
  .max-height {
    max-height: 95vh;
  }

  .mt-25 {
    margin-top: 7rem;
  }

  .mr-25 {
    margin-right: 0rem;
  }
}
</style>
