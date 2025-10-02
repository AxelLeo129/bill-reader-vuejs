<template>
  <teleport to="body">
    <div v-if="modelValue" class="modal-backdrop" variant="invoice">
      <div  :class="[
      'modal-container',
      'animate__animated',
      'animate__fadeIn',
      'bg-black/60',
      variant === 'invoice' ? 'modal-invoice-container' : ''
    ]">
        
        <slot />
        <!-- <button v-if="showCancel" class="mt-5 btn-registrarse bg-red-600 px-6 py-2 rounded-full text-white font-gobold hover:bg-red-700 transition" @click="close">Cerrar</button> -->
      </div>
    </div>
  </teleport>
</template>

<script setup lang="ts">
import 'animate.css';

const props = withDefaults(defineProps<{
  modelValue: boolean
  showCancel?: boolean
  variant?: string
}>(), {
  showCancel: true
})

const emit = defineEmits(['update:modelValue'])

function close() {
  emit('update:modelValue', false)
}


</script>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.75); /* Para que se note que es modal */
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 40;
}

.modal-container {
  padding: 1.5rem 0;
  border-radius: 2rem;
  max-height: 75vh;
  width: 100%;
  max-width:60rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  position: relative;
  overflow-y: auto;
  overflow-x: hidden;

}


.modal-invoice-container {
  max-width: 30rem;
}
@media(max-width:760px){
  .modal-container{
    margin: 0 1.5rem;
    max-height: 90vh;
  }
}
</style>
