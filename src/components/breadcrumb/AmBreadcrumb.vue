<template>
  <ElBreadcrumb class="am-breadcrumb" v-bind="{ ...$props, ...$attrs }" :separator="''">
    <slot />
  </ElBreadcrumb>
</template>
