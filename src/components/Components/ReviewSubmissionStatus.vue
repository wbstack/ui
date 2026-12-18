<template>
  <v-chip outlined pill small :color="color" class="pill--status">
    <v-icon small left>{{ icon }}</v-icon>
    {{ label }}
  </v-chip>
</template>

<script>
export default {
  name: 'ReviewSubmissionStatus',
  props: {
    status: {
      type: String,
      required: true,
      validator (value) {
        return ['submitted', 'review_started', 'approved', 'rejected', 'cancelled'].includes(value)
      },
    },
  },
  computed: {
    color () {
      const colors = {
        submitted: 'black',
        review_started: 'info',
        approved: 'success',
        rejected: 'error',
        cancelled: 'grey',
      }

      return colors[this.status]
    },
    label () {
      const labels = {
        submitted: 'Submitted',
        review_started: 'In review',
        approved: 'Approved',
        rejected: 'Declined',
        cancelled: 'Cancelled',
      }

      return labels[this.status]
    },
    icon () {
      const icons = {
        submitted: 'mdi-inbox',
        review_started: 'mdi-clock-outline',
        approved: 'mdi-check',
        rejected: 'mdi-minus-circle',
        cancelled: 'mdi-cancel',
      }

      return icons[this.status]
    },
  },
}
</script>

<style lang="css" scoped>
.pill--status:hover::before {
  opacity: 0;
}
</style>
