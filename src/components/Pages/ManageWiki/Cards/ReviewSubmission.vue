<!-- This component is for submitting a new review, not to edit or view the status of an existing one-->
<template>
  <v-card>
    <v-card-title>Submit for review</v-card-title>
    <v-card-text v-if="this.questionnaire">
      <v-alert type="info" text icon="mdi-information-outline">This instance is temporary. To keep it, submit it for review by the hosting policy review committee.</v-alert>

      <v-alert type="success" text v-if="this.questionnaire.is_complete">
        <div class="alert--profile">
          <span>Your wiki profile is complete. The committee will read it as part of this application. </span>
          <v-btn :to="getProfileLink(false)" small depressed color="black" outlined>Go to Profile</v-btn>
        </div>
      </v-alert>

      <v-alert type="warning" text icon="mdi-alert-outline" v-else>
        <div class="alert--profile">
          <span>Fill out your wiki profile before submitting.</span>
          <v-btn :to="getProfileLink(true)" small depressed color="black" outlined>Go to Profile</v-btn>
        </div>
      </v-alert>

      <v-form v-model="isFormValid" ref="reviewForm">
        <div class="text-body-1">
          We require that the structured data hosted on the platform is in the public domain or released under
          <ExternalLink url="https://creativecommons.org/publicdomain/zero/1.0/">CC0</ExternalLink>, and the license
          for the text in other namespaces allows commercial and non-commercial use and derivatives.
        </div>

        <RequiredCheckbox hide-details="auto">
          I confirm that the licensing rules for this Wikibase are compliant with the requirements above and described on the
          <ExternalLink class="mx-1" :url="`https://${this.$store.state.wikis.currentWikiDomain}/wiki/Project:Copyrights`">
            <span>Project:Copyrights</span>
          </ExternalLink>
          page.
        </RequiredCheckbox>

        <div class="text-body-1 mt-4">
          Visitors to your Wikibase should be able to understand what your project is about and whether they are welcome to contribute,
          reuse or refer to this data. We require making this clear in the information on the
          <ExternalLink :url="`https://${this.$store.state.wikis.currentWikiDomain}/wiki/Main_Page`">main</ExternalLink>
          or <ExternalLink :url="`https://${this.$store.state.wikis.currentWikiDomain}/wiki/Project:About`">Project:About</ExternalLink>
          page.
        </div>

      <RequiredCheckbox hide-details="auto">
        I confirm that the information describing the project to external users is visible on my Wikibase.
      </RequiredCheckbox>

      <RequiredCheckbox hide-details="auto">
        I confirm that I intend to take further care of the instance and ensure its compliance with Wikibase
        Cloud policies, stay reachable or pass my responsibilities over to another manager with Terms of
        Use-based responsibility.
      </RequiredCheckbox>
      </v-form>
    </v-card-text>
    <v-card-actions>
      <v-btn color="primary" v-on:click="submitReview" :disabled="!canSubmit">Submit for Review</v-btn>
    </v-card-actions>
  </v-card>
</template>

<script>
import ExternalLink from '../../../Components/ExternalLink.vue'
import RequiredCheckbox from '../../../Components/RequiredCheckbox.vue'

export default {
  name: 'ReviewSubmission',
  props: [
    'wikiId',
  ],
  components: {
    ExternalLink,
    RequiredCheckbox,
  },
  data: () => ({
    isFormValid: false,
  }),
  created () {
    this.$store.dispatch('loadWikiQuestionnaire', this.wikiId)
  },
  computed: {
    canSubmit () {
      return this.isFormValid && !!this.questionnaire?.is_complete
    },
    questionnaire: function () {
      return this.$store.getters.getQuestionnaireByWikiId(this.wikiId)
    },
  },
  methods: {
    getProfileLink: function (edit) {
      const name = edit ? 'TabSettingsProfileInnerEdit' : 'TabSettingsProfileInner'
      return this.$router.resolve({ name, params: this.$router.params }).href
    },
    submitReview: function () {
      if (!this.canSubmit) {
        return
      }

      // TODO: Consider if we should block form submission until success or failure of the dispatch and show an error?
      // there is no spec for this unhappy path right now.
      this.$store.dispatch('submitWikiForReview', {
        wikiId: this.wikiId,
      })
    },
  },
}
</script>

<style lang="css" scoped>
.alert--profile {
  display: flex;
  flex-flow: row wrap;
  justify-content: space-between;
  align-items: center;
  column-gap: 16px;
  row-gap: 12px;

  > span {
    display: inline-block;
    flex: 1 1 32ch;
  }
}
</style>
