<script setup>
import Header from '../components/Header.vue';
import Loader from '../components/Loader.vue';
import ByCode from '../components/ByCode.vue';
</script>


<template>
    <Loader v-if="isLoading"/>
    <Header />
    <div class=" h-screen overflow-hidden flex flex-row items-center justify-center md:flex-col login-container text-white ">
        <div class="bg-black/50 md:px-20 md:py-20 m-10 p-10 rounded-xl md:w-[50%] max-w-md md:max-w-5xl md:mr-20">
        <h2 class="md:text-5xl text-4xl text-center mb-10 font-gobold">
            Not found
        </h2>

        <div class="icon flex justify-center text-5xl">

            <font-awesome-icon icon="fa-notdef" class="" ></font-awesome-icon>
        </div>

        
        
        
        </div>

    </div>
    <ByCode />



</template>