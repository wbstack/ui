<template>
  <div>
    <QuestionHeader :title="title" :required="required"/>
    <div class="text-body-2">
      <slot name="body"></slot>
    </div>
    <v-textarea
      v-if="editable"
      auto-grow
      outlined
      rows="1"
      :placeholder="placeholder"
      hide-details="auto"
      :rules="rules"
      :value="value"
      @input="$emit('input', $event)"
    ></v-textarea>
    <v-sheet v-else color="grey lighten-3 pa-4" rounded>
      <pre class="text-body-2" v-if="value">{{ value }}</pre>
      <span v-else class="text-body-2 text--secondary">This section is empty. Consider providing the missing information.</span>
    </v-sheet>
  </div>
</template>

<script>
import ProfileQuestion from '@/mixins/ProfileQuestion'
import QuestionHeader from '@/components/Pages/ManageWiki/Questionnaire/QuestionHeader.vue'

export default {
  name: 'TextQuestion',
  components: { QuestionHeader },
  mixins: [ProfileQuestion],
  props: {
    placeholder: {
      type: String,
      required: true,
    },
    validationMessage: {
      type: String,
      required: false,
      default: 'Please provide an answer.',
    },
  },
}
</script>

<style lang="css" scoped>
</style>
