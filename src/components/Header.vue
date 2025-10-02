<template>
  <header
    class="w-full flex items-center justify-between ml-[-2rem] mt-[-3rem] px-4 py-2 absolute md:top-0 md:left-0 z-35"
  >
    <!-- Logo (siempre visible) -->
    <img
      src="../assets/icons/logo.png"
      alt="Logo Monte Carlo"
      class=" h-[10rem] md:h-[10rem] object-contain"
    />

    <div class="helper">
      <!-- Eslogan (oculto en móvil) -->
      <img
        src="../assets/icons/slogan.png"
        alt="Slogan Vive el gusto"
        class="h-14 md:h-[7rem] object-contain"
      />
      <font-awesome-icon v-if="token" @click="logout" icon="fa-sign-out" class="md:text-5xl text-4xl text-white/70 logout"/>
    </div>
  </header>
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
