<script setup lang="ts">
import { computed } from 'vue'
import { ORDER_STATUS } from '@/utils/constants'

const props = defineProps<{
  status: string
}>()

const statusText = computed(() => (ORDER_STATUS as Record<string, string>)[props.status] || props.status)

const statusType = computed(() => {
  switch (props.status) {
    case 'P':
      return 'warning'
    case 'I':
      return 'primary'
    case 'C':
      return 'success'
    case 'X':
      return 'info'
    default:
      return 'default'
  }
})
</script>