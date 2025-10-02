<template>
  <loader v-if="loading" />
  <AgeGateOverlay></AgeGateOverlay>
  <div class="w-screen h-screen background-image overflow-hidden justify-center md:justify-start flex flex-row items-center md:flex-col mt-0">
    <div class="bg-black/50 md:p-10 p-5 rounded-xl md:w-[75%] w-[80%] md:ml-10 mt-8" style="z-index: 15;">
    <h2 class="md:text-5xl text-4xl text-center mb-5 text-white font-gobold">
      USUARIOS REGISTRADOS
    </h2>
    <div class="p-4">
        <!-- Buscador -->
        <div class="mb-4 flex flex-col md:flex-row md:justify-between md:items-center gap-4">
          <input v-model="search" @input="fetchUsers" type="text" placeholder="Buscar por nombre o correo..." class="border px-3 py-2 rounded w-full max-w-md bg-black/60 text-white" />
          <select v-model="perPage" @change="fetchUsers" class="border px-3 py-2 rounded bg-black/60 text-white" >
            <option :value="5">5 por página</option>
            <option :value="10">10 por página</option>
            <option :value="25">25 por página</option>
            <option :value="50">50 por página</option>
          </select>
          <select v-model="hasInvoices" @change="fetchUsers" class="border px-3 py-2 rounded bg-black/60 text-white" >
            <option value="">Todos</option>
            <option value="1">Con facturas</option>
            <option value="2">Sin facturas</option>
          </select>
          <button
            @click="downloadReport"
            class="bg-black/60 hover:bg-black/80 text-white px-6 py-2 rounded-lg border border-white/30 shadow-md transition duration-300 ease-in-out text-sm font-semibold"
          >
            📄 Descargar reporte PDF
          </button>
        </div>


        <!-- Tabla -->
        <div class="overflow-x-auto overflow-y-auto max-h-[200px] rounded shadow bg-black/60">
          <table class="min-w-[800px] w-full divide-y divide-white text-sm text-left text-white">
            <thead>
              <tr>
                <th class="px-4 py-2">Nombre</th>
                <th class="px-4 py-2">Correo</th>
                <th class="px-4 py-2">Teléfono</th>
                <th class="px-4 py-2">Edad</th>
                <th class="px-4 py-2 hidden sm:table-cell">DPI</th>
                <th class="px-4 py-2">Ver facturas</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="user in users" :key="user.id" class="hover:bg-black/40">
                <td class="px-4 py-2">{{ user.name }}</td>
                <td class="px-4 py-2">{{ user.email }}</td>
                <td class="px-4 py-2">{{ user.phone }}</td>
                <td class="px-4 py-2">{{ user.age }}</td>
                <td class="px-4 py-2 hidden sm:table-cell">{{ user.dpi }}</td>
                <td class="relative px-4 py-2 group">
                  <font-awesome-icon v-if="user.invoices_count > 0" icon="fa-file-invoice-dollar" class="text-3xl text-white/70" style="cursor: pointer;" @click="fetchCodes(user.id)" />
                  <font-awesome-icon v-else icon="fa-times-circle" class="text-3xl text-white/70"/>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Paginación -->
        <div class="flex justify-between items-center mt-4 text-sm text-white">
          <span>Página {{ pagination.current_page }} de {{ pagination.last_page }}</span>
          <span>Total de usuarios registrados {{ pagination.total }}</span>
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
      <h3 class="text-xl text-white font-bold mb-4">Facturas</h3>

      <!-- Buscador -->
      <div class="flex gap-2 mb-4">
        <input v-model="modalSearch" @input="searchCodes" type="text"
          placeholder="Buscar código o factura..." class="border px-3 py-2 rounded w-full bg-black/60 text-white">
        <button @click="searchCodes" class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-full">
          Buscar
        </button>
      </div>

      <!-- Tabla -->
      <div class="overflow-x-auto overflow-y-auto max-h-[150px] rounded shadow bg-black/60">
        <table class="min-w-full divide-y divide-white text-sm text-left text-white">
          <thead>
            <tr>
              <th class="px-4 py-2">Código</th>
              <th class="px-4 py-2">Factura</th>
              <th class="px-4 py-2">Estado</th>
              <th class="px-4 py-2">Fotografía</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="code in codes" :key="code.code" class="hover:bg-black/40">
              <td class="px-4 py-2">{{ code.code ?? 'N/A' }}</td>
              <td class="px-4 py-2">{{ code.invoice_no }}</td>
              <td class="px-4 py-2">{{ code.invoice_status }}</td>
              <td class="px-4 py-2">
                <a :href="code.invoice_url" target="_blank"
                  class="text-white-400 underline hover:text-blue-600">Ver factura</a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Paginación -->
      <div class="flex justify-between items-center mt-4 text-sm text-white">
        <span>Página {{ modalPagination.current_page }} de {{ modalPagination.last_page }}</span>
        <div class="flex gap-2">
          <button @click="changeModalPage(modalPagination.current_page - 1)"
            :disabled="modalPagination.current_page <= 1"
            class="px-4 py-2 rounded-full font-bold transition bg-gray-200 hover:bg-gray-300 text-gray-800 disabled:opacity-50 disabled:cursor-not-allowed">
            Anterior
          </button>
          <button @click="changeModalPage(modalPagination.current_page + 1)"
            :disabled="modalPagination.current_page >= modalPagination.last_page"
            class="px-4 py-2 rounded-full font-bold transition bg-gray-200 hover:bg-gray-300 text-gray-800 disabled:opacity-50 disabled:cursor-not-allowed">
            Siguiente
          </button>
        </div>
      </div>
      <br>
      <div class="text-white">
        <span>Total de facturas {{ modalPagination.total }}</span>
      </div>

      <div class="buttons">
        <button @click="handleHideModal"
          class="mt-5 bg-red-600 px-6 py-2 rounded-full text-white font-gobold hover:bg-red-700 transition">
          Cerrar
        </button>
      </div>
    </div>
    </Modal>
    <AgeGateBottom/>
    <Footer></Footer>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { laravelApi } from '../services/api'
import Loader from '../components/Loader.vue'
import Modal from '../components/Modal.vue'
import AgeGateOverlay from '../components/AgeGateOverlay.vue'
import AgeGateBottom from '../components/AgeGateBottom.vue'
import Footer from '../components/Footer.vue'

const showInvoicesModal = ref(false)
const codes = ref([]);
const loading = ref(true);
const users = ref([])
const search = ref('')
const hasInvoices = ref('');
const pagination = ref({
  current_page: 1,
  last_page: 1,
  prev_page_url: null,
  next_page_url: null,
  total: 0
})
const perPage = ref(5)
const modalSearch = ref('');
const modalPagination = ref({
  current_page: 1,
  last_page: 1,
  total: 0
});
const currentUserId = ref(null);

const handleHideModal = () => {
  showInvoicesModal.value = false;
}

const downloadReport = async () => {
  loading.value = true;
  laravelApi.get('/api/export-users-report').then(response => {
    const blob = new Blob([response.data], { type: 'application/pdf' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'reporte_usuarios.pdf');
    document.body.appendChild(link);
    link.click();
  })
  .catch(error => {
    console.error('Error al generar el PDF', error);
  }).finally(() => loading.value = false);
}

const fetchCodes = async (id, page = 1) => {
  loading.value = true;
  currentUserId.value = id;
  const response = await laravelApi.get(`/api/invoices/user/${id}`, {
    params: {
      search: modalSearch.value || undefined,
      per_page: 5,
      page,
    },
  });
  codes.value = response.data.data;
  modalPagination.value = {
    current_page: response.data.current_page,
    last_page: response.data.last_page,
    total: response.data.total
  };
  loading.value = false;
  showInvoicesModal.value = true;
};

const searchCodes = () => {
  fetchCodes(currentUserId.value, 1);
};

const changeModalPage = (page) => {
  if (page >= 1 && page <= modalPagination.value.last_page) {
    fetchCodes(currentUserId.value, page);
  }
};

const fetchUsers = async () => {
  loading.value = true;
  const response = await laravelApi.get('/api/users', {
    params: {
      role: 'Client',
      per_page: perPage.value,
      page: pagination.value.current_page,
      search: search.value || undefined,
      has_invoices: hasInvoices.value
    },
  })

  users.value = response.data.data
  pagination.value = {
    current_page: response.data.current_page,
    last_page: response.data.last_page,
    prev_page_url: response.data.prev_page_url,
    next_page_url: response.data.next_page_url,
    total:  response.data.total
  }
  loading.value = false;
}

const goToPage = (page) => {
  pagination.value.current_page = page
  fetchUsers()
}

onMounted(fetchUsers)
</script>
