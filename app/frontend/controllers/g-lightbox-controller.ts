import GLightbox from 'glightbox'

import ApplicationController from './application-controller'

import { useGLightbox } from '@/composables/ui'

const glightbox = (await import('glightbox')).default

export default class GLightboxController extends ApplicationController {
  static values = {
    selector: String,
  }

  declare readonly selectorValue: string

  lightbox: ReturnType<typeof GLightbox> | null = null

  connect(): void {
    const { lightbox, init } = useGLightbox({ factory: glightbox, selector: this.selectorValue })
    init()
    this.lightbox = lightbox
  }

  disconnect(): void {
    if (this.lightbox) this.lightbox.close()
  }
}
