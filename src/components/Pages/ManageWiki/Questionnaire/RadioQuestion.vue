<template>
  <div>
    <QuestionHeader :title="title" :required="required"/>
    <div class="text-body-2">
      <slot name="body"></slot>
      <p v-if="editable">Choose the option that best describes the data in this Wikibase.</p>
    </div>
    <v-radio-group
      v-if="editable"
      :value="value"
      @change="onChange"
      v-bind="$attrs"
    >
      <slot></slot>
    </v-radio-group>
    <v-sheet v-else color="grey lighten-3 pa-4 text-body-2" rounded>
      <slot></slot>
      <span v-if="!value" class="text--secondary">This section is empty. Consider providing the missing information.</span>
    </v-sheet>
  </div>
</template>

<script>
import ProfileQuestion from '@/mixins/ProfileQuestion'
import QuestionHeader from '@/components/Pages/ManageWiki/Questionnaire/QuestionHeader.vue'

export default {
  name: 'RadioQuestion',
  components: { QuestionHeader },
  mixins: [ProfileQuestion],
  inheritAttrs: false,
  provide () {
    return { radioQuestion: this }
  },
  methods: {
    onChange (value) {
      this.$emit('input', value)
    },
  },
}
</script>

<style lang="css" scoped>
</style>
