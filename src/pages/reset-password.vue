<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { laravelApi } from '../services/api'
import useVuelidate from '@vuelidate/core'
import { required, minLength, sameAs } from '@vuelidate/validators'
import Swal from 'sweetalert2'
import Loader from '../components/Loader.vue'
import Header from '../components/Header.vue'
import Footer from '../components/Footer.vue'
import AgeGateOverlay from '../components/AgeGateOverlay.vue'
import AgeGateBottom from '../components/AgeGateBottom.vue'
const password = ref('')
const password_confirmation = ref('')
const isLoading = ref(false)

const route = useRoute()
const router = useRouter()

const email = route.query.email || ''
const token = route.query.token || ''

const rules = {
  password: { required, minLength: minLength(6) },
  password_confirmation: {
    required,
    sameAsPassword: sameAs(password, 'Las contraseñas deben coincidir'),
  },
}

const v$ = useVuelidate(rules, { password, password_confirmation })

const isFormReady = computed(() => v$.value.$dirty && !v$.value.$invalid)

const resetPassword = async () => {
  if (isLoading.value) return
  isLoading.value = true

  try {
    const response = await laravelApi.post('/api/reset-password', {
      token,
      email,
      password: password.value,
      password_confirmation: password_confirmation.value,
    })

    Swal.fire({
      icon: 'success',
      title: '¡Contraseña actualizada!',
      text: response.data.message || 'Ahora puedes iniciar sesión con tu nueva contraseña',
      confirmButtonText: 'Iniciar sesión',
    }).then(() => {
      router.push('/tellevaamonaco')
    })
  } catch (error) {
    const msg = error.response?.data?.message || 'Error al cambiar contraseña'
    Swal.fire('Error', msg, 'error')
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <Loader v-if="isLoading" />
  <AgeGateOverlay />

  <div class="relative h-screen flex flex-row items-center justify-center md:flex-col">
    <div class="md:mt-20 bg-black/50 md:px-20 p-10 rounded-xl md:w-[50%] md:max-w-3xl" style="margin: 1rem">
      <h2 class="md:text-5xl text-4xl text-center mb-10 text-white font-gobold">
        REESTABLECER CONTRASEÑA
      </h2>

      <form @submit.prevent="resetPassword" class="space-y-6">
        <div class="flex flex-col lg:flex-row lg:space-x-4 space-y-6 md:space-y-0">
          <!-- Nueva contraseña -->
          <div class="w-full">
            <label class="block font-gobold mb-1 text-white/80 text-xl tracking-wider">
              NUEVA CONTRASEÑA
            </label>
            <input
              type="password"
              v-model="password"
              class="w-full py-1 rounded-full bg-white/40 text-white px-2 border border-gray-300"
              @blur="v$.password.$touch()"
            />
            <span v-if="v$.password.$dirty && v$.password.required.$invalid" class="text-red-400 text-xs font-gobold">
              Campo requerido
            </span>
            <span v-if="v$.password.$dirty && v$.password.minLength.$invalid" class="text-red-400 text-xs font-gobold">
              Mínimo 6 caracteres
            </span>
          </div>

          <!-- Confirmar contraseña -->
          <div class="w-full">
            <label class="block font-gobold mb-1 text-white/80 text-xl tracking-wider">
              CONFIRMAR CONTRASEÑA
            </label>
            <input
              type="password"
              v-model="password_confirmation"
              class="w-full py-1 rounded-full bg-white/40 text-white px-2 border border-gray-300"
              @blur="v$.password_confirmation.$touch()"
            />
            <span v-if="v$.password_confirmation.$dirty && v$.password_confirmation.required.$invalid" class="text-red-400 text-xs font-gobold">
              Campo requerido
            </span>
            <span v-if="v$.password_confirmation.$dirty && v$.password_confirmation.sameAsPassword.$invalid" class="text-red-400 text-xs font-gobold">
              Las contraseñas no coinciden
            </span>
          </div>
        </div>

        <!-- Botón -->
        <div class="flex justify-center">
          <button
            :disabled="!isFormReady"
            type="submit"
            class="disabled:bg-green-500 bg-[--verde-700] hover:bg-[#0BBC23] font-gobold px-10 py-2 rounded-lg text-white text-lg font-bold"
          >
            ACTUALIZAR CONTRASEÑA
          </button>
        </div>
      </form>
    </div>
    <AgeGateBottom />
  </div>

  <Footer />
</template>

<style scoped>
@import '../style.css';
</style>
