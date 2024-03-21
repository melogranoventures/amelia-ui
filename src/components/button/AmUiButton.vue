<template>
  <button class="am-ui-button">
    <slot />
  </button>
</template>

<script setup></script>

<style scoped>
.am-ui-button {
  background-color: #007bff;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 16px;
  font-weight: bold;
  transition: background-color 0.3s;
}
</style>
