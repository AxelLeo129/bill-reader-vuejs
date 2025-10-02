<template>
  <div class="min-h-screen bg-cover bg-center flex flex-col items-center justify-center text-white" style="background-image: url('/bg-heineken.jpg')">
    <AgeGateOverlay/>
    <div class="bg-black/60 p-4 rounded-xl shadow-md text-center">
      <h1 class="text-3xl font-gobold mb-4">¿Eres mayor de edad?</h1>
      <p class="mb-6 font-regular">Verifica tu edad antes de ingresar</p>
      <div class="flex flex-col gap-4">
        <button @click="handleAgeConfirmation(true)" class="bg-green-700 hover:bg-green-900 text-white px-4 py-3 rounded font-gobold">
          Sí, soy mayor de edad
        </button>
        <button @click="handleAgeConfirmation(false)" class="bg-red-600 hover:bg-red-900 text-white px-2 py-3 rounded font-gobold">
          No, no soy mayor de edad
        </button>
      </div>
    </div>
  </div>
  <AgeGateBottom />
  <Footer></Footer>
</template>
<script setup>
import { useRouter } from 'vue-router'
import Footer from '../components/Footer.vue'
import Swal from 'sweetalert2'
import AgeGateOverlay from '../components/AgeGateOverlay.vue'
import AgeGateBottom from '../components/AgeGateBottom.vue'

const router = useRouter()

const handleAgeConfirmation = (isAdult) => {
  if (isAdult) {
    localStorage.setItem('passedAgeGate', 'true')
    localStorage.setItem('hasVisa', 'true')
    router.push('/tellevaamonaco')
  } else {
    Swal.fire({
      icon: 'error',
      title: 'Acceso denegado',
      text: 'Debes ser mayor de edad para ingresar.',
      confirmButtonColor: '#d33'
    })
  }
}
</script>
<style scoped>
select {
  min-width: 80px;
}
</style>