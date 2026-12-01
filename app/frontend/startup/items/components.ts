import { createApp, vaporInteropPlugin, type App } from 'vue'
import { RegleVuePlugin } from '@regle/core'
import { createPinia } from 'pinia'
import plugin from 'turbo-mount/vue'
import { TurboMount } from 'turbo-mount'
import { registerComponent } from 'turbo-mount/vue'

import { i18n } from '@/i18n'
import index from '@/components/index.vue'

type Data = Record<string, unknown>

const pinia = createPinia()

plugin.mountComponent = (mountProps) => {
  const { el, Component, props } = mountProps
  const app = createApp(Component, props as Data)
  app.use(pinia)
  if (i18n) app.use(i18n)
  app.use(RegleVuePlugin).use(vaporInteropPlugin).mount(el)
  return () => {
    app.unmount()
  }
}

const turboMount = new TurboMount()

// to register a component use:
// registerComponent(turboMount, "Hello", Hello); // where Hello is the imported the component

// to override the default controller use:
// registerComponent(turboMount, "Hello", Hello, HelloController); // where HelloController is a Stimulus controller extended from TurboMountController

// oxlint-disable-next-line no-explicit-any
registerComponent(turboMount, 'index', index as unknown as App<any>)
