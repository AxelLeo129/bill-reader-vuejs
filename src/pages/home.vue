<script setup>
import { ref, onMounted, nextTick, computed } from 'vue'
import { laravelApi, flaskApi } from '../services/api'
import Swal from 'sweetalert2'
import Loader from '../components/Loader.vue'
import Modal from '../components/Modal.vue'
import Footer from '../components/Footer.vue'
import AgeGateOverlay from '../components/AgeGateOverlay.vue'
import AgeGateBottom from '../components/AgeGateBottom.vue'

const codigos = ref([])
const loading = ref(false);
const fileInput = ref(null);
const loadingText = ref("");
const imagePreview = ref(null);
const showModal = ref(false);
const showGuide = ref(false);
const currentPage = ref(1);
const lastPage = ref(1);

/**
 * Obtiene el listado de códigos desde el backend con paginación y búsqueda
 */
const fetchCodigos = async (page = 1) => {
  try {
    loading.value = true;
    const res = await laravelApi.get('/api/codes', {
      params: {
        page,
        search: "",
        per_page: 5,
      },
    });
    codigos.value = res.data.data || [];
    currentPage.value = res.data.current_page;
    lastPage.value = res.data.last_page;
  } catch (err) {
    console.error('Error al obtener códigos:', err);
  } finally {
    loading.value = false;
  }
};

const changePage = async (page) => {
  if (page >= 1 && page <= lastPage.value) {
    await fetchCodigos(page);
  }
};

/**
 * Abre el selector de archivos.
 */
const openFileDialog = () => {
  fileInput.value?.click();
};

/**
 * Valida si la imagen subida es una factura usando IA vía API Flask.
 * @param {string} base64Image - Imagen en base64
 * @returns {Promise<boolean>} `true` si es factura válida
 */
const validateInvoiceWithOpenAI = async (base64Image) => {
  try {
    loadingText.value = "Verificando si la imagen es una factura válida...";
    loading.value = true;
    const res = await flaskApi.post('/api/validate-invoice', { image: base64Image });
    return res.data?.isInvoice;
  } catch (error) {
    console.error('Error al validar con OpenAI:', error);
    return false;
  } finally {
    loading.value = false;
  }
};

/**
 * Activa la subida de imagen. Si no ha visto la guía, muestra modal educativo.
 */
const triggerImageUpload = () => {
  const hideInstructions = localStorage.getItem('hideInstructions');
  if(!hideInstructions) {
    loading.value = true;
    showGuide.value = true;
    setTimeout(() => loading.value = false, 1000);
  }
  else {
    nextTick(openFileDialog);
  }
};

const isPdf = computed(() => {
  return imagePreview.value?.startsWith('data:application/pdf');
});

/**
 * Maneja la imagen seleccionada, la convierte a base64 y la valida como factura.
 * @param {Event} event - Evento `change` del input file
 */
const handleImageChange = async (event) => {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = async (e) => {
    const base64 = e.target.result;
    const isValid = await validateInvoiceWithOpenAI(base64);  

    if (!isValid) {
      imagePreview.value = null;
      fileInput.value.value = '';
      Swal.fire('Factura no válida', 'La imagen seleccionada no parece ser una factura legible.', 'error');
      return;
    }

    imagePreview.value = base64;
    showModal.value = true;
  };

  reader.readAsDataURL(file);
};


/**
 * Método para crear / adjuntar una nueva factura.
 */
const sendInvoice = async () => {
  loadingText.value = "Verificando si la imagen es una factura válida...";
  loading.value = true;

  try {
    const response = await flaskApi.post('/api/process-invoice', { image: imagePreview.value });

    const invoiceBody = {
      url: response.data.original_url,
      invoice_no: response.data.invoice_number,
      codes_to_generate: response.data.codes_to_generate,
      send: true
    };

    if (!invoiceBody.invoice_no || invoiceBody.invoice_no === '0000000000') {
      fileInput.value.value = '';
      imagePreview.value = null;
      throw new Error("Factura no legible, por inténtalo con una imágen más clara.");
    }

    const user = await laravelApi.get('/api/user');
    let ticket = "";

    if (!invoiceBody.codes_to_generate || invoiceBody.codes_to_generate === '0') {
      fileInput.value.value = '';
      imagePreview.value = null;
      loadingText.value = "Factura inválida. Enviando ticket de soporte...";
      const rs = await laravelApi.post('/api/zendesk/ticket', {
        name: user.data.name,
        email: user.data.email,
        originalImageUrl: response.data.original_url,
        processedImageUrl: response.data.image_url
      });
      ticket = rs.data.ticket_id;
      invoiceBody.send = false;
      loadingText.value = "Registrando factura...";
    }

    if (response.data.product_type === 'ninguno') {
      loadingText.value = "Factura inválida. Enviando ticket de soporte...";
      const rs = await laravelApi.post('/api/zendesk/ticket', {
        name: user.data.name,
        email: user.data.email,
        originalImageUrl: response.data.original_url,
        processedImageUrl: response.data.image_url
      });
      ticket = rs.data.ticket_id;
      invoiceBody.send = false;
      loadingText.value = "Registrando factura...";
    } else {
      loadingText.value = "Factura válida, adjuntando...";
    }

    invoiceBody.ticket_id = ticket;
    invoiceBody.email = user.data.email;
    invoiceBody.phone = user.data.phone;

    const res = await laravelApi.post('/api/invoices', invoiceBody);
    const { invoice } = res.data;

    if (invoice) {
      loading.value = false;
      showModal.value = false;

      let titleHtml = ``; 
      let icon = "";
      let swalHtml = `
        <div style="text-align: center; font-size: 15px;">
          <p>Tu factura fue adjuntada correctamente 🎉</p>
      `;

      if (invoiceBody.send === false) {
        icon = "warning";
        titleHtml = `<h1 style="margin-top: 10px; color: #eab308;">Tu factura fue enviada a revisión.</h1>`;
        swalHtml += `
          <p>Recibirás noticias por correo o WhatsApp si la factura es válida o no.</p>
        `;
      } else {
        icon = "success";
        titleHtml = `<h1 style="margin-top: 10px; color: #16a34a;">¡Factura válida!</h1>`;
        swalHtml += `
          <p>Recibirás un código por cada Sixpack en la factura registrada.</p>
        `;
      }

      swalHtml += `
        <p style="margin-top: 10px;">📌 <em>Recuerda guardar tu factura física o digital. Es necesaria para reclamar tu premio si resultas ganador.</em></p>
        </div>
      `;

      Swal.fire({
        icon,
        title: titleHtml,
        html: swalHtml,
        confirmButtonText: 'Aceptar'
      });
      fileInput.value.value = '';
      imagePreview.value = null;
      await fetchCodigos();
    } else {
      throw new Error('Respuesta inesperada del servidor');
    }

  } catch (err) {
    loading.value = false;
    showModal.value = false;
    fileInput.value.value = '';
    imagePreview.value = null;

    if (err.response?.data?.errors) {
      const errores = Object.values(err.response.data.errors).flat().join('\n');
      Swal.fire({
        icon: 'error',
        title: '¡Ocurrió un error!',
        text: errores
      });
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: err.response?.data?.message || err.message || 'Algo salió mal',
      });
    }
  }
};

const handleCloseGuideAndUpload = () => {
  showGuide.value = false;
  nextTick(() => openFileDialog());
};

onMounted(async () => {
  try {
    await fetchCodigos()
  } catch (err) {
    console.error('Token inválido o expirado:', err)
  }
})
</script>

<template>
  <Loader v-if="loading" :text="loadingText" />
  <AgeGateOverlay/>
  <div class="w-screen min-h-screen flex flex-col background-image overflow-y-auto">
    <div class="flex gap-20 pb-10 pt-40">
      <div class="flex flex-col md:flex-row justify-center gap-5 w-full md:max-w-6xl mx-auto px-8 md:px-10">
        <div class="bg-black/60 rounded-xl px-5 md:p-8 flex-1 flex flex-col justify-center items-center min-h-[20rem] max-h-[25rem] text-center cursor-pointer" style="z-index: 15;" @click="() => { nextTick(triggerImageUpload); }" >
          <h2 class="md:text-5xl text-4xl mb-6 text-white font-gobold">SUBIR FACTURA</h2>

          <button>
            <font-awesome-icon icon="fa-arrow-up-from-bracket" class="text-6xl text-white/70" />
            <h2 class="text-white/70 text-2xl font-gobold pt-2">Selecciona una factura</h2>
          </button>
        </div>


        <div class="bg-black/60 rounded-xl px-5  md:p-8 flex-1 flex flex-col justify-center items-center min-h-[20rem] max-h-[25rem] text-center" style="z-index: 15;">
          <h2 class="md:text-5xl text-4xl  text-center mb-10 text-white font-gobold">
            OPORTUNIDADES ACUMULADAS
          </h2>
          <div class="max-h-80 overflow-y-auto scroll-smooth pr-2 w-2/3">
            <div class="grid grid-cols-1 divide-y divide-white/20">

              <p v-if="codigos.length === 0" class="text-center text-white/70 text-2xl font-gobold pt-2">
                Tu historial de facturas <br> aparecerá aquí
              </p>

              <div
                v-for="codigo in codigos"
                :key="codigo.id"
                class="flex items-center justify-between gap-4 py-4 text-white text-sm"
              >
                <!-- Código -->
                <span class="w-1/3 truncate font-bold">{{ codigo.code }}</span>
      
                <!-- Link -->
                <div class="w-1/3 text-right">
                  <a
                    v-if="codigo.invoice_url"
                    :href="codigo.invoice_url"
                    target="_blank"
                    class="text-white-400 underline hover:text-blue-600"
                  >
                    Ver factura
                  </a>
                </div>
              </div>
            </div>
          </div>
          <!-- Paginación -->
          <div class="flex justify-center mt-4 gap-4">
            <button
              @click="changePage(currentPage - 1)"
              :disabled="currentPage <= 1"
              class="px-4 py-2 rounded-full font-bold transition bg-gray-200 hover:bg-gray-300 text-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <font-awesome-icon icon="fa-arrow-left" class="text-1xl text-black" />
            </button>
            <span class="text-white font-bold">{{ currentPage }} / {{ lastPage }}</span>
            <button
              @click="changePage(currentPage + 1)"
              :disabled="currentPage >= lastPage"
              class="px-4 py-2 rounded-full font-bold transition bg-gray-200 hover:bg-gray-300 text-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <font-awesome-icon icon="fa-arrow-right" class="text-1xl text-black" />
            </button>
          </div>
        </div>
      </div>
    </div>

   

    <input ref="fileInput" type="file" accept="image/*,.pdf" class="hidden" @change="handleImageChange" />

    <Modal v-model="showModal">
      <h1 class="text-white text-4xl md:text-5xl font-gobold mb-5">CONFIRMAR FACTURA</h1>
      <div class="text-center flex flex-col md:flex-row gap-4 md:gap-16 h-screen items-center">

        <!-- FACTURA MOSTRADA -->
        <div>
          <div v-if="isPdf">
            <iframe :src="imagePreview" class="rounded shadow mx-auto max-w-full w-80 h-[500px]" frameborder="0"></iframe>
          </div>
          <div v-else>
            <img :src="imagePreview" alt="Factura subida" class="rounded mx-auto max-w-full" style="width: 20rem;" />
          </div>
        </div>

        <!-- ACCIONES Y TEXTO -->
        <div class="flex flex-col items-center justify-center text-center">

          <p class="text-white font-gobold text-sm md:text-1xl mb-3">
            ¿Quieres registrar esta factura?<br>
            Si no es correcta, puedes seleccionar otra imagen o volver a tomar la foto.
          </p>

          <button @click="() => { showModal = false; nextTick(openFileDialog); }" class="bg-blue-500 text-white px-6 py-2 rounded-full font-gobold hover:bg-blue-600 transition">
            Cambiar factura
          </button>

          <button @click="sendInvoice" class="mt-3 bg-green-600 text-white px-6 py-2 rounded-full font-gobold hover:bg-green-700 transition">
            Guardar esta factura
          </button>

        </div>
      </div>
    </Modal>

    <!-- 🧾 Modal educativo -->
    <Modal v-model="showGuide">
      <h1 class="text-white text-4xl md:text-5xl font-gobold mb-2">SUBIR FACTURA</h1>
      <div class="text-center flex flex-col md:flex-row gap-4 md:gap-16 h-sreen items-center">

        <div class="">
          <img style="width: 20rem;" src="../assets/images/example-invoice.png"
              alt="Ejemplo de factura"
              class="rounded  mx-auto max-w-full" />
        </div>

        <div class="flex flex-col items-center justify-center text-center"  >
          <p class="text-white font-gobold text-md  md:text-2xl">PARA QUE LA FACTURA SEA VÁLIDA REVISA <br> QUE CONTENGA LO SIGUIENTE</p>
          
          <button @click="handleCloseGuideAndUpload"
            class="mt-4 bg-blue-600 px-6 py-2 rounded-full text-white font-gobold hover:bg-blue-700 transition">
            Entendido / Subir factura
          </button>

          <button @click="showGuide = false" class="mt-3 text-sm text-gray-300 bg-red-600 py-2 px-6 rounded-full font-gobold hover:bg-red-800">
            Cerrar
          </button>
        </div>
      </div>
    </Modal>


  </div>
  <Footer/>
  <AgeGateBottom />
</template>


<style scoped>
.icon{
  width: 2rem;
  height: 2rem;
  border-radius: 20%;
}
</style>