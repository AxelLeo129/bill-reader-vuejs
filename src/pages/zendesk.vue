<template>
  <loader v-if="loading" />
  <AgeGateOverlay></AgeGateOverlay>
  <div class="w-screen h-screen background-image overflow-hidden flex flex-row items-center md:flex-col">
    <div class="bg-black/50 p-5 rounded-xl md:w-[75%] ml-10 mt-44">
    <h2 class="md:text-5xl text-4xl text-center mb-10 text-white font-gobold">
        FACTURAS PENDIENTES
      </h2>
      <div class="p-4">
        <!-- Buscador -->
        <div class="mb-4 flex flex-col md:flex-row md:justify-between md:items-center gap-4">
          <input v-model="search" @input="fetchInvoices" type="text" placeholder="Buscar por No. ticket..." class="border px-3 py-2 rounded w-full max-w-md bg-black/60 text-white" />
          <select v-model="perPage" @change="fetchInvoices" class="border px-3 py-2 rounded bg-black/60 text-white">
            <option :value="5">5 por página</option>
            <option :value="10">10 por página</option>
            <option :value="25">25 por página</option>
            <option :value="50">50 por página</option>
          </select>
        </div>


        <!-- Tabla -->
        <div class="overflow-x-auto rounded shadow bg-black/60">
          <table class="min-w-full divide-y divide-white text-sm text-left text-white">
            <thead>
              <tr>
                <th class="px-4 py-2">No. Ticket</th>
                <th class="px-4 py-2">Código</th>
                <th class="px-4 py-2">No. Factura</th>
                <th class="px-4 py-2">Nombre</th>
                <th class="px-4 py-2">DPI</th>
                <th class="px-4 py-2">URL Documento</th>
                <th class="px-4 py-2">Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="invoice in invoices" :key="invoice.id" class="hover:bg-black/40">
                <td class="px-4 py-2">{{ invoice.ticket ?? 'Revisada' }}</td>
                <td class="px-4 py-2">{{ invoice.code }}</td>
                <td class="px-4 py-2">{{ invoice.invoice_no }}</td>
                <td class="px-4 py-2">{{ invoice.user.name }}</td>
                <td class="px-4 py-2">{{ invoice.user.dpi }}</td>
                <td class="px-4 py-2">
                  <a :href="invoice.url" target="_blank" class="text-white-400 underline hover:text-blue-600" >Ver factura</a>
                </td>
                <td class="px-4 py-2 flex gap-2">
                  <button @click="openModal(invoice)" class="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 text-xs font-bold">
                    Aceptar
                  </button>
                  <button @click="promptRejectReason(invoice)" class="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 text-xs font-bold">
                    Rechazar
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Paginación -->
        <div class="flex justify-between items-center mt-4 text-sm text-white">
          <span>Página {{ pagination.current_page }} de {{ pagination.last_page }}</span>
          <div class="flex gap-2">
            <button
              class="px-3 py-1 border rounded disabled:opacity-50 bg-black/60 text-white"
              :disabled="!pagination.prev_page_url"
              @click="goToPage(pagination.current_page - 1)"
            >
              Anterior
            </button>
            <button
              class="px-3 py-1 border rounded disabled:opacity-50 bg-black/60 text-white"
              :disabled="!pagination.next_page_url"
              @click="goToPage(pagination.current_page + 1)"
            >
              Siguiente
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
  <Modal v-model="showInvoicesModal" :showCancel="false">
    <div class="text-center">
        <form @submit.prevent="handleSubmit" class="mt-6 text-white text-left">
          <div class="mb-4">
            <label class="block font-semibold">No. Factura</label>
            <input v-model="invoice_no" type="text" class="w-full border px-4 py-2 rounded bg-black/50 text-white" @blur="v$.invoice_no.$touch" />
            <p v-if="v$.invoice_no.$error" class="text-red-500 text-sm mt-1">Campo requerido</p>
          </div>

          <div class="mb-4">
            <label class="block font-semibold">Cantidad de códigos a generar</label>
            <input v-model="codes_to_generate" type="number" min="1" class="w-full border px-4 py-2 rounded bg-black/50 text-white" @blur="v$.codes_to_generate.$touch" />
            <p v-if="v$.codes_to_generate.$error" class="text-red-500 text-sm mt-1">
              Ingresa al menos 1 código
            </p>
          </div>

          <div class="buttons">
            <button type="submit" style="margin-right: 0.5rem;" class="mt-5 bg-green-600 px-6 py-2 rounded-full text-white font-gobold hover:bg-green-700 transition">
              Enviar códigos
            </button>
            <button style="margin-right: 0.5rem;" @click="handleHideModal" class="mt-5 bg-red-600 px-6 py-2 rounded-full text-white font-gobold hover:bg-red-700 transition">Cerrar</button>
          </div>
        </form>
    </div>
  </Modal>
  <Modal v-model="showRejectModal" :showCancel="false">
    <div class="text-center">
        <form @submit.prevent="handleReject" class="mt-6 text-white text-left">
          <div class="mb-4">
            <label class="block font-semibold">Razón</label>
            <input v-model="reason" type="text" class="w-full border px-4 py-2 rounded bg-black/50 text-white" @blur="v$.reason.$touch" />
            <p v-if="rejectV$.reason.$error" class="text-red-500 text-sm mt-1">Campo requerido</p>
          </div>

          <div class="buttons">
            <button type="submit" style="margin-right: 0.5rem;" class="mt-5 bg-green-600 px-6 py-2 rounded-full text-white font-gobold hover:bg-green-700 transition">
              Rechazar
            </button>
            <button style="margin-right: 0.5rem;" @click="handleHideRejectModal" class="mt-5 bg-red-600 px-6 py-2 rounded-full text-white font-gobold hover:bg-red-700 transition">Cerrar</button>
          </div>
        </form>
    </div>
  </Modal>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { laravelApi } from '../services/api'
import Loader from '../components/Loader.vue'
import AgeGateOverlay from '../components/AgeGateOverlay.vue'
import Modal from '../components/Modal.vue'
import { required, minValue } from '@vuelidate/validators'
import Swal from 'sweetalert2'
import useVuelidate from '@vuelidate/core'

const loading = ref(true);
const invoices = ref([])
const search = ref('')
const pagination = ref({
  current_page: 1,
  last_page: 1,
  prev_page_url: null,
  next_page_url: null,
})
const perPage = ref(10)
const showInvoicesModal = ref(false);
const invoice = ref(null);
const invoice_no = ref("");
const codes_to_generate = ref(0);
const showRejectModal = ref(false);
const reason = ref("");

const rejectRules = {
  reason: { required }
}

const rejectV$ = useVuelidate(rejectRules, { reason });

const rules = {
  invoice_no: { required },
  codes_to_generate: {
    required,
    minValue: minValue(1)
  }
}

const v$ = useVuelidate(rules, { invoice_no, codes_to_generate })

const openModal = (localInvoice) => {
  showInvoicesModal.value = true
  invoice.value = localInvoice
  invoice_no.value = localInvoice.invoice_no || ''
  codes_to_generate.value = 1
}

const promptRejectReason = (localInvoice) => {
  showRejectModal.value = true;
  invoice.value = localInvoice;
}

const handleReject = async () => {
  loading.value = true;
  try {
    await laravelApi.put(`/api/invoices/reject-zendesk/${invoice.value.id}/${invoice.value.user.id}`, {
      reason: reason.value
    })

    Swal.fire({
      icon: 'success',
      title: 'Factura rechazada correctamente',
      confirmButtonText: 'Aceptar'
    });

    fetchInvoices()
    showRejectModal.value = false
  } catch (error) {
    console.log(err)
    loading.value = false;

    if (err.response?.data?.errors) {
      const errores = Object.values(err.response.data.errors)
        .flat()
        .join('\n');

      Swal.fire('Error de validación', errores, 'error');
    } else {
      Swal.fire('Error', err.response?.data?.message || err.message || 'Error inesperado', 'error');
    }
  }
}

const fetchInvoices = async () => {
  const response = await laravelApi.get('/api/invoices/status', {
    params: {
      status: 'Pendiente',
      per_page: perPage.value,
      page: pagination.value.current_page,
      ticket: search.value || undefined,
    },
  })

  invoices.value = response.data.data
  pagination.value = {
    current_page: response.data.current_page,
    last_page: response.data.last_page,
    prev_page_url: response.data.prev_page_url,
    next_page_url: response.data.next_page_url,
  }
  loading.value = false;
}

const goToPage = (page) => {
  pagination.value.current_page = page
  fetchInvoices()
}

const handleSubmit = async () => {
  loading.value = true;
  try {
    await laravelApi.put(`/api/invoices/zendesk/${invoice.value.id}/${invoice.value.user.id}`, {
      invoice_no: invoice_no.value,
      codes_to_generate: codes_to_generate.value,
    })

    Swal.fire({
      icon: 'success',
      title: 'Factura actualizada correctamente',
      confirmButtonText: 'Aceptar'
    });

    fetchInvoices()
    showInvoicesModal.value = false
  } catch (error) {
    console.log(err)
    loading.value = false;

    if (err.response?.data?.errors) {
      const errores = Object.values(err.response.data.errors)
        .flat()
        .join('\n');

      Swal.fire('Error de validación', errores, 'error');
    } else {
      Swal.fire('Error', err.response?.data?.message || err.message || 'Error inesperado', 'error');
    }
  }
}

const handleHideRejectModal = () => {
  showRejectModal.value = false;
}

const handleHideModal = () => {
  showInvoicesModal.value = false
}

onMounted(fetchInvoices)
</script>
<style>
.buttons {
  display: flex;
  justify-content: space-between;
}
</style>