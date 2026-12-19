import { backend } from '@/config.json'

import { useConfig } from '@/composables'

const { baseURL } = useConfig()

baseURL.value = backend.api.baseURL
