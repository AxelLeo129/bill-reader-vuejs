<script setup>
import { onMounted, onBeforeUnmount } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const goToQa = () => {
  router.push('/qa');
}

onMounted(() => {
  document.body.classList.add('landing')
});

onBeforeUnmount(() => {
  document.body.classList.remove('landing')
});

</script>

<template>
  <div class="flex flex-col items-center justify-start py-6 px-4 md:px-8 min-h-[80vh]">
    <div class="flex flex-row items-start w-full">
        <!-- Columna 1 -->
        <div class="w-3/5 lg:w-3/12 flex flex-col items-start pr-2">
            <img src="../assets/icons/tellevaamonaco-landing.png" alt="Monte Carlo te lleva a Mónaco" class="-ml-3 mb-6 mt-12 lg:mt-0 lg:w-[95%] lg:mb-48" />
            <img src="../assets/icons/hashtag-landing.png" alt="#MonteCarloWorld - Vive el gusto" class="w-48 md:w-56 lg:w-3/4" />
            <img src="../assets/icons/slogan-landing.png" alt="#MonteCarloWorld - Vive el gusto" class="w-48 md:w-56 mb-4 lg:w-3/4" />
        </div>

        <!-- Columna 2 (nueva, solo visible en lg+) -->
        <div class="hidden lg:flex lg:w-6/12 flex-col px-2 items-center min-h-[40vh]">
            <div class="border-2 border-lime-400 rounded-xl p-4 mx-4 max-w-3xl w-[90%] shadow-lg mt-40 mb-10">
                <div class="flex flex-col gap-2">
                    <!-- Paso 1 -->
                    <div class="relative flex items-center bg-black/50 px-6 min-h-[10vh]">
                        <!-- Imagen sobresaliente -->
                        <img src="../assets/images/icon-1-landing.png" alt="Six pack" class="w-24 h-24 object-contain absolute left-0 -top-4" />

                        <!-- Texto desplazado para dar espacio a la imagen -->
                        <p class="text-white text-sm md:text-xl font-gobold pl-16" style="left: 40px; position: absolute;">
                            Compra tu six pack de Cerveza Monte Carlo
                        </p>
                    </div>
                    <!-- Paso 2 -->
                    <div class="flex items-center gap-4 bg-black/50 min-h-[10vh]">
                        <img src="../assets/images/icon-2-landing.png" alt="Registro" class="w-24 h-24 object-contain" />
                        <p class="text-white text-sm md:text-xl font-gobold">
                            Regístrate en: <span class="text-lime-400 font-bold">WWW.MONTECARLO.COM.GT</span>
                        </p>
                    </div>

                    <!-- Paso 3 -->
                    <div class="flex items-center gap-4 bg-black/50 min-h-[13vh]">
                        <img src="../assets/images/icon-3-landing.png" alt="Sube factura" class="w-24 h-24 object-contain" />
                        <p class="text-white text-sm md:text-xl font-gobold">
                            Sube tu factura y ¡ya estás participando para ganarte <br> un viaje a Mónaco! Gracias a Cerveza Monte Carlo.
                        </p>
                    </div>
                </div>
            </div>
            
            <div class="text-center text-white text-sm md:text-base px-4 my-5 leading-relaxed">
                <p class="font-semibold font-gobold">
                    Promoción válida <br class="block md:hidden">
                    del <span class="text-lime-400 font-bold">15 de julio</span> al <span class="text-lime-400 font-bold">15 de septiembre de 2025</span>.
                </p>
                <p class="mt-2 font-gobold">
                    Exclusiva para mayores de <span class="font-bold">21 años</span>. Consulta bases y reglamento en:
                    <span class="font-bold">WWW.MONTECARLO.COM.GT</span>
                </p>
                <p class="mt-2 font-gobold hover:text-blue-700" style="cursor: pointer;" @click="goToQa()">
                    ¿Tienes más dudas? Vista nuenstra sección de Preguntas y respuestas
                </p>
            </div>
        </div>

        <!-- Columna 3 (la que antes era la 2) -->
        <div class="w-2/5 lg:w-3/12 flex justify-end pl-2">
            <img src="../assets/icons/beer-landing.png" alt="Cerveza Monte Carlo Premium" class="w-72 md:w-60 mb-8 mt-32 lg:w-[90%]" />
        </div>
    </div>
    <!-- 4. Caja de pasos -->
    <div class="border-2 border-lime-400 rounded-xl p-4 mx-4 max-w-3xl w-4/5 shadow-lg lg:hidden">
        <div class="flex flex-col gap-2">
            <!-- Paso 1 -->
            <div class="flex items-center gap-4 bg-[#00572d]">
                <img src="../assets/images/icon-1-landing.png" alt="Six pack" class="w-14 h-14 object-contain" />
                <p class="text-white text-xs md:text-base font-gobold">Compra tu six pack de <br> Cerveza Monte Carlo</p>
            </div>

            <!-- Paso 2 -->
            <div class="flex items-center gap-4 bg-[#00572d]">
                <img src="../assets/images/icon-2-landing.png" alt="Registro" class="w-14 h-14 object-contain" />
                <p class="text-white text-xs md:text-base font-gobold">
                    Regístrate en: <br> <span class="text-lime-400 font-bold">WWW.MONTECARLO.COM.GT</span>
                </p>
            </div>

            <!-- Paso 3 -->
            <div class="flex items-center gap-4 bg-[#00572d]">
                <img src="../assets/images/icon-3-landing.png" alt="Sube factura" class="w-14 h-14 object-contain" />
                <p class="text-white text-xs md:text-base font-gobold">
                    Sube tu factura y ¡ya estás <br> participando para ganarte <br> un viaje a Mónaco! Gracias <br> a Cerveza Monte Carlo.
                </p>
            </div>

        </div>
    </div>

    <!-- 5. Texto legal -->
    <div class="text-center text-white text-xs md:text-base px-4 my-5 leading-relaxed lg:hidden">
        <p class="font-semibold font-gobold">
            Promoción válida <br class="block md:hidden">
            del <span class="text-lime-400 font-bold">15 de julio</span> al <span class="text-lime-400 font-bold">15 de septiembre de 2025</span>.
        </p>
        <p class="mt-2 font-gobold">
            Exclusiva para mayores de <span class="font-bold">21 años</span>. <br> Consulta bases y reglamento en: <br>
            <span class="font-bold">WWW.MONTECARLO.COM.GT</span>
        </p>
        <p class="mt-2 font-gobold hover:text-blue-700" style="cursor: pointer;" @click="goToQa()">
            Preguntas Frecuentes
        </p>
    </div>
    
  </div>
   <footer class="bg-black text-white text-center py-2 px-4 text-sm font-gobold">
      "EL CONSUMO DE ESTE PRODUCTO CAUSA SERIOS DAÑOS A LA SALUD" PB-1106-2025.
    </footer>
</template>

<style scoped>


</style>
