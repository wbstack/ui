<template>
    <v-checkbox
      :input-value="checked"
      :rules="rules"
      required
      @change="onChange"
      v-bind="$attrs"
    >
        <template v-slot:label>
          <span class="text-body-1">
            <slot></slot><span class="red--text">*</span>
          </span>
        </template>
    </v-checkbox>
</template>

<script>
export default {
  props: {
    value: {
      type: Boolean,
      default: false,
    },
    rules: {
      type: Array,
      default () {
        return [() => !!this.checked || '']
      },
    },
  },
  data () {
    return {
      checked: this.value,
    }
  },
  watch: {
    value (v) {
      this.checked = v
    },
  },
  methods: {
    onChange (v) {
      this.checked = !!v
      this.$emit('input', this.checked)
    },
  },
}
</script>
