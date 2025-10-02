<!-- src/components/Loader.vue -->
<template>
  <div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50" style="flex-direction: column;">
    <div class="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
     <p v-if="text" class="mt-4 text-md font-semibold text-center text-white">{{ text }}</p>
  </div>
</template>

<script setup>
defineProps({
  text: String
});
</script>

<style scoped></style>
