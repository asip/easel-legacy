// import Toastify from 'toastify-js'
import { customRef, ref, type Ref } from 'vue'

import type StartToastifyInstance from 'toastify-js'

const Toastify = (await import('toastify-js')).default

export const useToastify = function (options?: StartToastifyInstance.Options): {
  toast: Ref<StartToastifyInstance.Options | undefined, StartToastifyInstance.Options | undefined>
} {
  const toastRef = ref<StartToastifyInstance.Options>()

  const toast = customRef<StartToastifyInstance.Options | undefined>(() => {
    return {
      get() {
        return toastRef.value
      },
      set(value: StartToastifyInstance.Options | undefined) {
        toastRef.value = value
        showToast(value)
      },
    }
  })

  const showToast = (value: StartToastifyInstance.Options | undefined): void => {
    if (value) Toastify({ ...options, ...value }).showToast()
  }

  return { toast }
}
