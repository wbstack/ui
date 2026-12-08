export default {
  props: {
    title: {
      type: String,
      required: true,
    },
    editable: {
      type: Boolean,
      required: false,
      default: false,
    },
    required: {
      type: Boolean,
      required: false,
      default: false,
    },
    value: {
      type: [String, null],
      required: false,
      default: '',
    },
  },
  computed: {
    rules () {
      if (!this.$props.required) {
        return []
      }

      return [(value) => !!value || this.validationMessage]
    },
  },
}
