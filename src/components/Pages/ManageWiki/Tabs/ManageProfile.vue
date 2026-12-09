<template>
  <v-main>
    <v-container>
      <v-row>
        <v-col>
          <Details :wikiId="this.wikiId"/>
        </v-col>
      </v-row>
      <v-row>
        <v-col>
          <Questionnaire
            v-if="questionnaire"
            :wiki-id="this.wikiId"
            :questionnaire="this.questionnaire"
            :editing="editing && this.questionnaire.can_be_edited"
            @dirty-change="(isDirty) => hasUnsavedChanges = isDirty"
          />
          <div v-else class="text-center">
            <v-progress-circular indeterminate color="primary"></v-progress-circular>
          </div>
        </v-col>
      </v-row>
    </v-container>
    <v-dialog v-model="showDiscardDialog" width="300" persistent>
      <v-card>
        <v-card-title>Discard unsaved changes?</v-card-title>
        <v-card-text>
          You've made changes to your profile that haven't been saved. If you leave now, they will be lost.
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn
            text
            @click="() => closeDiscardDialog(true)"
            variant="light"
            class="red--text"
          >Discard edits</v-btn>
          <v-btn
            text
            @click='() => closeDiscardDialog(false)'
          >Keep editing</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-main>
</template>

<script>
import Details from '~/components/Pages/ManageWiki/Cards/Details'
import Questionnaire from '@/components/Pages/ManageWiki/Cards/Questionnaire.vue'

export default {
  name: 'ManageWiki',
  components: {
    Details,
    Questionnaire,
  },
  created () {
    this.$store.dispatch('loadWikiQuestionnaire', this.wikiId)
  },
  computed: {
    wikiId: function () {
      return this.$route.params.id
    },
    questionnaire: function () {
      return this.$store.getters.getQuestionnaireByWikiId(this.wikiId)
    },
  },
  props: {
    editing: {
      type: Boolean,
      required: false,
      default: false,
    },
  },
  data () {
    return {
      hasUnsavedChanges: false,
      showDiscardDialog: false,
      resolveDiscard: null,
    }
  },
  methods: {
    confirmDiscard () {
      this.showDiscardDialog = true
      return new Promise((resolve) => { this.resolveDiscard = resolve })
    },
    closeDiscardDialog (discard) {
      this.showDiscardDialog = false
      this.resolveDiscard?.(discard)
      this.resolveDiscard = null
    },
    async beforeWindowUnload (e) {
      if (this.hasUnsavedChanges) {
        e.preventDefault()
      }
    },
  },
  async beforeRouteLeave (to, from, next) {
    if (!this.hasUnsavedChanges) {
      return next()
    }

    next(await this.confirmDiscard() ? undefined : false)
  },
  mounted () {
    window.addEventListener('beforeunload', this.beforeWindowUnload)
  },
  beforeDestroy () {
    window.removeEventListener('beforeunload', this.beforeWindowUnload)
  },
}
</script>

<style scoped>
</style>
