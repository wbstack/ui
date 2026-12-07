<template>
    <v-checkbox v-model="checked" :rules="[() => !!checked || '']" required v-bind="$attrs">
        <template v-slot:label>
          <span>
            <slot></slot><span class="red--text">*</span>
          </span>
        </template>
    </v-checkbox>
</template>

<script>
export default {
  data: () => ({ checked: false }),
}
</script>
