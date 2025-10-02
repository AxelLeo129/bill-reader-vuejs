<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { laravelApi } from '../services/api'; // Asegurate de tener bien este path
import Swal from 'sweetalert2';
import Loader from '../components/Loader.vue';
import useVuelidate from '@vuelidate/core'
import { required, email as emailVerification, minLength } from '@vuelidate/validators'
import Footer from '../components/Footer.vue';
import AgeGateOverlay from '../components/AgeGateOverlay.vue'
import AgeGateBottom from '../components/AgeGateBottom.vue'


const email = ref('');
const password = ref('');
const isLoading = ref(false);
const forgotEmail = ref('');
const isForgotOpen = ref(false);
const isSendingReset = ref(false);

const router = useRouter();

const rules = {
  email: { required, email: emailVerification },
  password: { required, minLength: minLength(6) }
}

const v$ = useVuelidate(rules, {
  email,
  password
});

const isFormReady = computed(() => {
  return v$.value.$dirty && !v$.value.$invalid
})

const goToRegister = () => {
  router.push('/register')
}

const goToInstructions = () => {
  router.push('/landing');
}

const login = async () => {
  if (isLoading.value) return;

  isLoading.value = true;

  try {
    const res = await laravelApi.post('/api/login', {
      email: email.value,
      password: password.value,
    });

    const token = res.data?.token;
    const user = res.data?.user;

    if (token && user) {
      localStorage.setItem('token', token);
      localStorage.setItem('role', user.role);
      isLoading.value = false;

      Swal.fire({
        icon: 'success',
        title: '¡Bienvenido!',
        text: `Hola ${user.name}, tu inicio de sesión fue exitoso 👋`,
        confirmButtonText: 'Ir al inicio'
      });
      if(user.role == 'Client') router.push('/home');
      else if (user.role == 'Admin') router.push('/dashboard');
      else if (user.role == 'Community Manager') router.push('/zendesk');
    } else {
      throw new Error('Respuesta inesperada del servidor');
    }

  } catch (err) {
    console.log(err)
    isLoading.value = false;

    if (err.response?.data?.errors) {
      const errores = Object.values(err.response.data.errors)
        .flat()
        .join('\n');

      Swal.fire('Error de validación', errores, 'error');
    } else {
      Swal.fire('Error', err.response?.data?.message || err.message || 'Error inesperado', 'error');
    }
  }
};

const sendResetEmail = async () => {
  if (!forgotEmail.value) {
    return Swal.fire('Campo requerido', 'Ingresa tu correo electrónico', 'warning')
  }

  isSendingReset.value = true
  try {
    isForgotOpen.value = false
    await laravelApi.post('/api/forgot-password', {
      email: forgotEmail.value,
    })
    forgotEmail.value = ''
    Swal.fire('Correo enviado', 'Revisa tu bandeja de entrada para continuar con el cambio de contraseña.', 'success')
  } catch (err) {
    forgotEmail.value = ''
    const msg = err.response?.data?.message || err.message || 'Error inesperado'
    Swal.fire('Error', msg, 'error')
  } finally {
    isSendingReset.value = false
  }
}

</script>

<template>
  <Loader v-if="isLoading || isSendingReset"/>
 
  <div class="relative h-screen flex flex-row items-center justify-center md:flex-col login-container">
    <AgeGateOverlay/>
    <div class="bg-black/50 md:px-20 p-10 rounded-xl md:w-[50%] max-w-sm md:max-w-3xl ">
      <h2 class="md:text-5xl text-4xl text-center mb-10 text-white font-gobold">
        INICIAR SESIÓN
      </h2>

      <form @submit.prevent="login" class="space-y-6">
        <!-- Inputs: apilados en móvil, en fila en desktop -->
        <div class="flex flex-col lg:flex-row lg:space-x-4 space-y-6 md:space-y-0">
          <!-- Email -->
          <div class="w-full">
            <label for="email" class="block font-gobold font-regular mb-1 text-white/80 text-xl tracking-wider">CORREO ELECTRÓNICO</label>
            <input
              id="email"
              v-model="email"
              type="email"
              required
              class="w-full py-1 rounded-full bg-white/40 text-white px-2 border border-gray-300"
              @blur="v$.email.$touch"
            />
            <span v-if="v$.email.$dirty && v$.email.required.$invalid" class="text-red-400 text-xs font-gobold">Campo requerido</span>
            <span v-if="v$.email.$dirty && v$.email.email.$invalid" class="text-red-400 text-xs font-gobold">Ingresa un email inválido</span>
          </div>

          <!-- Password -->
          <div class="w-full">
            <label for="password" class="block font-gobold font-regular mb-1 text-white/80 text-xl tracking-wider">CONTRASEÑA</label>
            <input
              id="password"
              v-model="password"
              type="password"
              required
              class="w-full py-1 rounded-full bg-white/40 text-white px-2 border border-gray-300"
              @blur="v$.password.$touch()"
            />
            <span v-if="v$.password.$dirty && v$.password.required.$invalid" class="text-red-400 text-xs font-gobold">Campo requerido</span>
            <span v-if="v$.password.$dirty && v$.password.minLength.$invalid" class="text-red-400 text-xs font-gobold">Mínimo 6 caracteres</span>
          </div>
        </div>

        <!-- Botón Ingresar -->
        <div class="flex justify-center">
          <button
            :disabled="!isFormReady"
            type="submit"
            class="disabled:bg-green-500 bg-[--verde-700] hover:bg-[#0BBC23] font-gobold px-10 py-2 rounded-lg text-white text-lg font-bold w-50"
          >
            INGRESAR
          </button>
        </div>

        <!-- ¿No tienes cuenta? -->
        <p class="text-sm font-semibold font-gobold text-center mt-4 text-white/80 tracking-wider">¿NO TIENES CUENTA?</p>

        <!-- Botón Crear cuenta -->
        <div class="flex justify-center">
          <button
            @click="goToRegister"
            type="button"
            class="bg-red-600 hover:bg-red-700 p-2 rounded-full text-white Gobold-high-bold font-gobold"
          >
            CREAR CUENTA
          </button>

        </div>
        
        <!-- ¿Olvidaste tu contraseña? -->
        <p class="text-sm font-gobold text-center mt-4 text-white/80 tracking-wider">
          <a href="#" @click.prevent="isForgotOpen = true" class="underline hover:text-white">
            ¿Olvidaste tu contraseña?
          </a>
        </p>

        <p class="text-sm font-gobold text-center mt-4 text-white/80 tracking-wider">
          <a href="#" @click.prevent="goToInstructions" class="underline hover:text-white">
            ¡Entérate cómo participar!
          </a>
        </p>
        
      </form> 

      <!-- Modal Olvidé mi contraseña -->
      <div v-if="isForgotOpen" class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80">
        <div class="bg-white rounded-lg p-6 w-full max-w-md">
          <h3 class="text-xl font-bold mb-4 text-center">Recuperar contraseña</h3>
          <input
            type="email"
            v-model="forgotEmail"
            placeholder="Ingresa tu correo electrónico"
            class="w-full px-4 py-2 mb-4 border border-gray-300 rounded"
          />
          <div class="flex justify-end gap-2">
            <button @click="isForgotOpen = false" class="px-4 py-2 bg-gray-300 rounded">Cancelar</button>
            <button
              @click="sendResetEmail"
              :disabled="isSendingReset"
              class="px-4 py-2 bg-[--verde-700] text-white rounded hover:bg-[#0BBC23]"
            >
              Enviar
            </button>
          </div>
        </div>
      </div>
      
    </div>
    <AgeGateBottom />
    
    
    
    
    
  </div>
  
  
  
  <Footer></Footer>


</template>

<style scoped>
@import '../style.css';



</style>
