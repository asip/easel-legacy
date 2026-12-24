<script lang="ts" setup vapor>
import CommentList from './comment/List.vue'
import CommentForm from './comment/Form.vue'

import { backend } from '@/config.json'

import { useLocale } from '@vesperjs/vue'

import { useAccount, /* useComments , */ useRoute, useToasts, useConfig } from '@/composables'

/*
const { viewData } = defineProps<{ viewData?: any }>()
globalThis.console.log(JSON.stringify(viewData))
*/

const { autodetect } = useLocale()
const { toasts } = useToasts()
const { baseURL } = useConfig()
const { authenticate, flash } = useAccount()
// const { getComments } = useComments()

autodetect()

baseURL.value = backend.api.baseURL

await authenticate()
toasts.value = flash.value

const route = useRoute()
const id: string = (route.params as { id?: string })?.id ?? ''

// await getComments(id)
</script>

<template>
  <div>
    <!-- CommentList / -->
    <CommentList :frame-id="id" />
    <CommentForm :frame-id="id" />
  </div>
</template>
