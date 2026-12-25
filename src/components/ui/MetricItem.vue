<script setup lang="ts">
defineProps<{ value: string; label: string }>()
</script>

<template>
  <div class="metric-item">
    <strong>{{ value }}</strong>
    <span>{{ label }}</span>
  </div>
</template>

<style scoped>
.metric-item {
  display: block;
  padding: 0;
  text-align: center;
}

.metric-item strong {
  display: block;
  color: var(--color-white);
  font-family: var(--font-body);
  font-size: 38px;
  font-weight: 300;
  letter-spacing: normal;
  line-height: normal;
}

.metric-item span {
  display: block;
  margin-top: 24px;
  color: #9c9c9c;
  font-family: var(--font-body);
  font-size: 38px;
  font-weight: 300;
  line-height: normal;
}

@media (max-width: 768px) {
  .metric-item strong,
  .metric-item span {
    font-size: 30px;
  }
}
</style>
