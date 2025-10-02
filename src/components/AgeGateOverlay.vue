<template>
  <div class="absolute inset-0 justify-center flex items-center pointer-events-none">

    <!-- Redes sociales arriba: centrado en móviles, a la derecha en desktop -->
    <div
    class="absolute top-6   left-auto right-6 flex gap-4 pointer-events-auto"
    >
    
    <div class="text-right pointer-events-auto block md:hidden -mr-6">
      
      <span class="text-white text-sm">Síguenos en</span>
      <div class="flex justify-center gap-3 items-center mt-1">
        <a href="https://www.facebook.com/CervezaMonteCarloGT" target="_blank" rel="noopener noreferrer">
          <font-awesome-icon :icon="['fab', 'facebook']" class="text-2xl text-white hover:text-blue-500 transition-colors" />
          </a>
          <a href="https://www.instagram.com/cerveza_montecarlo/" target="_blank" rel="noopener noreferrer">
            <font-awesome-icon :icon="['fab', 'instagram']" class="text-2xl text-white hover:text-pink-500 transition-colors" />
          </a>
        </div>
      </div>

      
      
      <div class="flex items-center md:mt-0 mt-2">
        
        <font-awesome-icon v-if="token" @click="logout" icon="fa-sign-out" class="md:text-5xl text-4xl text-end   text-white/70 logout"/>
      </div>
      
    </div>
    
    <!-- Imagen legal al lado izquierdo -->
    <img
    src="../assets/images/legales-vertical.png"
    alt="Legal"
    class="absolute md:-left-2 -left-8 top-0 h-full object-contain"
      />
      <img 
      src="../assets/icons/tellevaamonaco.png"
      class="absolute top-10 md:left-20 left-10 md:w-32  w-28 z-10 pointer-events-none"
      alt="Monte Carlo te lleva a Mónaco"
      />
</div>
</template>



<script setup>
import { useRouter } from 'vue-router';

const token = localStorage.getItem('token')
const router = useRouter();

/**
 * Cerrar sesión
 */
const logout = () => {
  localStorage.removeItem("role");
  localStorage.removeItem("token");
  router.push('/tellevaamonaco');
}

</script>


<style scoped>
header {
  background: transparent;
}

.helper {
  display: flex;
  align-items: center;
}

.logout {
  margin-left: 1.5rem;
  cursor: pointer;
}

</style>