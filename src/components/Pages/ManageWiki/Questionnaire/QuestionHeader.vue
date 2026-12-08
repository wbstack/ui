<template>
  <p>
    <span class="text-body-1 font-weight-bold">{{ title }}</span>
    <span v-if="!required" class="font-weight-light text-body-2"> (optional)</span>
  </p>
</template>

<script>
export default {
  name: 'QuestionHeader',
  props: {
    title: {
      type: String,
      required: true,
    },
    required: {
      type: Boolean,
      required: false,
      default: false,
    },
  },
}
</script>

<style lang="css" scoped>
</style>
