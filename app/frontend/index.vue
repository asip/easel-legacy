<script lang="ts" setup>
import { Component, defineAsyncComponent } from 'vue'

const { path, viewData = '{}' } = defineProps<{ path: string; viewData?: string }>()

const viewDataMap = JSON.parse(viewData)
const viewDataOut = viewDataMap && Object.keys(viewDataMap).length !== 0 ? viewDataMap : null

// const AsyncComponent = defineAsyncComponent(() => import(/* @vite-ignore */ `./${path}.vue`))
const modules = import.meta.glob<Component>('./components/**/*.vue')
const AsyncComponent = defineAsyncComponent(modules[`./components/${path}.vue`])
</script>

<template>
  <Suspense>
    <AsyncComponent v-bind="viewDataOut && { viewData: viewDataOut }" />
    <template #fallback>
      <div>Loading...</div>
    </template>
  </Suspense>
</template>
