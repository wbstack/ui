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
            :editing="editing"
          />
          <div v-else class="text-center">
            <v-progress-circular indeterminate color="primary"></v-progress-circular>
          </div>
        </v-col>
      </v-row>
    </v-container>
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
}
</script>

<style scoped>
</style>
