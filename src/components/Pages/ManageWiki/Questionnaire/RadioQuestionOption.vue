<template>
  <v-radio :value="value" class="option" v-if="isEditable">
    <template v-slot:label>
      <div class="text-body-2">
        <div class="option__title font-weight-bold">{{title}}</div>
        <div class="option__description">
          <slot></slot>
        </div>
      </div>
    </template>
  </v-radio>

  <div v-else-if="isSelected">
    <p class="font-weight-medium mb-1">{{title }}</p>
    <div class="text-body-2">
      <slot></slot>
    </div>
  </div>
</template>

<script>
export default {
  name: 'RadioQuestionOption',
  props: {
    title: {
      type: String,
      required: true,
    },
    value: {
      type: String,
      required: true,
    },
  },
  inject: {
    radioQuestion: { default: null },
  },
  computed: {
    isEditable () {
      return !this.radioQuestion || this.radioQuestion.editable
    },
    isSelected () {
      return !!this.radioQuestion && this.radioQuestion.value === this.value
    },
  },
}
</script>

<style lang="css" scoped>
.option {
  align-items: start;
}

.option__title {
  margin-block-start: 2px;
}
</style>
