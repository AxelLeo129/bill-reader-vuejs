<template>
  <div class="absolute bottom-0 left-0 w-full z-0 md:block hidden " >
    <div class="flex justify-between">
      <!-- Esloganes -->
      <div class="img ml-5 flex cursor-pointer-none">
        <img
          src="../assets/icons/slogannn.png "
          alt="#MonteCarloWorld"
          class="mb-2 max-w-xs cursor-pointer-none"
          style="width: 12rem;"
        />
        <img
          src="../assets/icons/slogan-vive-el-gusto.png"
          alt="Vive el gusto"
          class="max-w-xs cursor-pointer-none"
          style="width: 12rem;"
        />
      </div>

      <!-- Derecha: Síguenos en -->
      
    </div>
    <div class="bg-black text-white text-xs md:text-sm py-1.5 px-4 flex jusitfy-between">
      <!-- Primera fila: Powered by CODE a la izquierda, Términos al centro -->
      <div class="relative flex items-center w-full justify-between"> 
        <div>
          <a href="https://code.com.gt/" target="_blank" class="text-left text-white hover:text-blue-600 cursor-pointer-auto">Powered by CODE</a>
        </div>

        <div class="flex flex-col text-center justify-center items-center mt-3">
          <a href="https://monte-carlo-bills.s3.us-east-2.amazonaws.com/assets/T%C3%A9rminos+y+Condiciones+-+Promoci%C3%B3n+Cerveza+Monte+Carlo++2025.pdf" target="_blank" class="hover:text-blue-600 absolute text-center mb-10 opacity-80 pointer-events-auto">
            Términos y Condiciones
          </a>
          <div class="text-center font-semibold uppercase mt-1">
            “EL CONSUMO DE ESTE PRODUCTO CAUSA SERIOS DAÑOS A LA SALUD”. PB-095-2025
          </div>
        </div>



        <div class="mr-10 text-right pointer-events-auto">
          <span class="text-white text-sm">Síguenos en</span>
          <div class="flex justify-end gap-3 items-center mt-1">
            <a href="https://www.facebook.com/CervezaMonteCarloGT" target="_blank" rel="noopener noreferrer">
              <font-awesome-icon :icon="['fab', 'facebook']" class="text-2xl text-white hover:text-blue-500 transition-colors" />
            </a>
            <a href="https://www.instagram.com/cerveza_montecarlo/" target="_blank" rel="noopener noreferrer">
              <font-awesome-icon :icon="['fab', 'instagram']" class="text-2xl text-white hover:text-pink-500 transition-colors" />
            </a>
          </div>
        </div>
      </div>

      
    </div>
    


    
  </div>

  
</template>
