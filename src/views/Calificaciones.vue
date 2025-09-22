<template>
  <div class="card p-3">
    <h3>Cálculo de calificaciones</h3>
    <form @submit.prevent="calcular">
      <div class="row g-3">
        <div class="col-md-4" v-for="(nota, i) in notas" :key="i">
          <label class="form-label">Nota {{ i+1 }}</label>
          <input
            type="number"
            class="form-control"
            :class="{ 'is-invalid': notas[i] !== null && !validaNota(notas[i]) }"
            v-model.number="notas[i]"
            placeholder="10 - 70"
            min="10"
            max="70"
            required
            @input="onNotaInput($event, i)"
          />
          <div class="invalid-feedback">
            La nota debe estar entre 10 y 70
          </div>
        </div>

        <div class="col-md-4">
          <label class="form-label">Asistencia (%)</label>
          <input
            type="number"
            class="form-control"
            :class="{ 'is-invalid': asistencia !== null && !validaAsistencia(asistencia) }"
            v-model.number="asistencia"
            placeholder="0 - 100"
            min="0"
            max="100"
            required
            @input="onAsistenciaInput($event)"
          />
          <div class="invalid-feedback">
            La asistencia debe estar entre 0 y 100
          </div>
        </div>
      </div>

      <button class="btn btn-primary mt-3">Calcular</button>
    </form>

    <div
      v-if="resultado"
      class="alert mt-3"
      :class="aprobado ? 'alert-success' : 'alert-danger'"
    >
      {{ resultado }}
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const notas = ref([null, null, null]);
const asistencia = ref(null);
const resultado = ref("");
const aprobado = ref(false);

// Funciones de validación (lógica visual de borde rojo)
const validaNota = (n) => n >= 10 && n <= 70;
const validaAsistencia = (a) => a >= 0 && a <= 100;

// Popups nativos mientras se escribe
const onNotaInput = (e, idx) => {
  const val = notas.value[idx];
  // si está vacío, no mostrar error ni popup
  if (val === null || val === "" || Number.isNaN(val)) {
    e.target.setCustomValidity("");
    return;
  }
  if (!validaNota(val)) {
    e.target.setCustomValidity("La nota debe estar entre 10 y 70");
    e.target.reportValidity(); // muestra el popup
  } else {
    e.target.setCustomValidity(""); // limpia el popup
  }
};

const onAsistenciaInput = (e) => {
  const val = asistencia.value;
  if (val === null || val === "" || Number.isNaN(val)) {
    e.target.setCustomValidity("");
    return;
  }
  if (!validaAsistencia(val)) {
    e.target.setCustomValidity("La asistencia debe estar entre 0 y 100");
    e.target.reportValidity();
  } else {
    e.target.setCustomValidity("");
  }
};

const calcular = () => {
  if (
    notas.value.some((n) => n === null || !validaNota(n)) ||
    asistencia.value === null ||
    !validaAsistencia(asistencia.value)
  ) {
    resultado.value = "Error en las validaciones";
    aprobado.value = false;
    return;
  }
  const promedio =
    notas.value[0] * 0.35 + notas.value[1] * 0.35 + notas.value[2] * 0.3;
  if (promedio >= 40 && asistencia.value >= 80) {
    resultado.value = `Promedio: ${promedio.toFixed(2)} - Aprobado`;
    aprobado.value = true;
  } else {
    resultado.value = `Promedio: ${promedio.toFixed(2)} - Reprobado`;
    aprobado.value = false;
  }
};
</script>
