<template>
  <div class="card p-3">
    <h3>Formulario de registro</h3>
    <form ref="formRef" @submit.prevent="registrar" novalidate>
      <!-- Nombre -->
      <input
        ref="nombreRef"
        type="text"
        class="form-control mb-2"
        v-model="nombre"
        placeholder="Nombre"
        required
        :class="{ 'is-invalid': nombre !== '' && !soloLetras(nombre) }"
        @input="onNombreInput"
      />

      <!-- Correo -->
      <input
        ref="correoRef"
        type="email"
        class="form-control mb-2"
        v-model="correo"
        placeholder="Correo"
        required
        :class="{ 'is-invalid': correo !== '' && !esCorreo(correo) }"
        @input="onCorreoInput"
      />

      <!-- Contraseña -->
      <input
        ref="passRef"
        type="password"
        class="form-control mb-2"
        v-model="pass"
        placeholder="Contraseña"
        required
        :class="{ 'is-invalid': pass !== '' && pass2 !== '' && pass !== pass2 }"
        @input="onPasswordInput"
      />

      <!-- Repetir contraseña -->
      <input
        ref="pass2Ref"
        type="password"
        class="form-control mb-2"
        v-model="pass2"
        placeholder="Repetir contraseña"
        required
        :class="{ 'is-invalid': pass !== '' && pass2 !== '' && pass !== pass2 }"
        @input="onPasswordInput"
      />

      <div v-if="mensajeError" class="alert alert-warning">{{ mensajeError }}</div>
      <button class="btn btn-success" type="submit">Enviar</button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const formRef = ref(null)
const nombreRef = ref(null)
const correoRef = ref(null)
const passRef = ref(null)
const pass2Ref = ref(null)

const nombre = ref('')
const correo = ref('')
const pass = ref('')
const pass2 = ref('')
const mensajeError = ref('')


const soloLetras = (txt) => /^[A-Za-zÁÉÍÓÚÜáéíóúüÑñ ]+$/.test(txt.trim())
const esCorreo = (c) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c)

// POPUPS en tiempo real
const onNombreInput = (e) => {
  if (!nombre.value) {
    e.target.setCustomValidity('El nombre es obligatorio')
  } else if (!soloLetras(nombre.value)) {
    e.target.setCustomValidity('El nombre solo debe contener letras y espacios')
  } else {
    e.target.setCustomValidity('')
  }
  e.target.reportValidity()
}

const onCorreoInput = (e) => {
  if (!correo.value) {
    e.target.setCustomValidity('El correo es obligatorio')
  } else if (!esCorreo(correo.value)) {
    e.target.setCustomValidity('El correo no tiene un formato válido')
  } else {
    e.target.setCustomValidity('')
  }
  e.target.reportValidity()
}

const onPasswordInput = (e) => {
  // Si ambas están vacías o una vacía, no mostrar popup aún
  if (!pass.value || !pass2.value) {
    passRef.value.setCustomValidity('')
    pass2Ref.value.setCustomValidity('')
  } else if (pass.value !== pass2.value) {
    passRef.value.setCustomValidity('Las contraseñas no coinciden')
    pass2Ref.value.setCustomValidity('Las contraseñas no coinciden')
  } else {
    passRef.value.setCustomValidity('')
    pass2Ref.value.setCustomValidity('')
  }
  e.target.reportValidity()
}

// Validación completa al enviar, bloquea si hay errores
const validarTodo = () => {
  
  onNombreInput({ target: nombreRef.value })
  onCorreoInput({ target: correoRef.value })
  onPasswordInput({ target: pass2Ref.value })

  // checkValidity 
  const ok = formRef.value.checkValidity()
  if (!ok) {
    // muestra el primer popup inválido
    const firstInvalid = [nombreRef.value, correoRef.value, passRef.value, pass2Ref.value]
      .find(el => !el.checkValidity())
    firstInvalid && firstInvalid.reportValidity()
  }
  return ok
}

const registrar = () => {
  if (!validarTodo()) {
    mensajeError.value = 'Revisa los campos resaltados'
    return
  }

  mensajeError.value = ''
  alert('El registro se ha realizado correctamente ')

  // Limpia formulario despues de enviar correctamente
  nombre.value = ''
  correo.value = ''
  pass.value = ''
  pass2.value = ''
  nombreRef.value.setCustomValidity('')
  correoRef.value.setCustomValidity('')
  passRef.value.setCustomValidity('')
  pass2Ref.value.setCustomValidity('')
}
</script>
