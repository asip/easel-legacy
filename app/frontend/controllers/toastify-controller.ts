// import Toastify from 'toastify-js'
import ApplicationController from './application-controller'

import { useToasts } from '@/composables'

export default class ToastifyController extends ApplicationController {
  static values = {
    flashes: String,
  }

  declare readonly flashesValue: string

  connect(): void {
    const { toasts } = useToasts()

    const flashes = this.flashesValue
      ? (JSON.parse(this.flashesValue) as Record<string, string[]>)
      : {}

    toasts.value = flashes
  }
}
