<template>
  <v-card>
    <v-card-title>About this Wikibase</v-card-title>
    <v-card-text>
      <v-alert v-if="!questionnaire.can_be_edited" type="info" icon="mdi-lock">
        <div class="alert--locked">
          <span>Your profile is locked while it awaits or  undergoes review. To make changes,
          cancel your current submission, update your profile, and resubmit.</span>
          <v-btn :to="getReviewLink()" small depressed outlined>Go to Review</v-btn>
        </div>
      </v-alert>

      <v-alert type="info" text icon="mdi-information-outline">
        Keeping your profile up to date helps people find and understand your Wikibase. This is also what the review committee reads when you submit this Wikibase.
      </v-alert>

      <v-btn color="gray" v-if="!editing && questionnaire.can_be_edited" @click="edit">Edit Profile</v-btn>

      <component :is="editing ? 'v-form' : 'div'" ref="form" class="questions mt-4 text-body-1">
        <RadioQuestion
          title="Is the data in this Wikibase intended for reuse by other people?"
          :editable="editing"
          v-model="response.reuse_intention"
          required
          :error-messages="errors.reuse_intention"
        >
          <template #body>
            <p>
              Wikibase serves different use cases: from sharing data that anyone can rely on to get insights and build useful applications, to data staging and experimentation in an isolated sandbox. As people explore the Wikibase ecosystem, we want to make it easier for them to identify and discover datasets that are actually meant for reuse by audiences beyond their contributing community, taken care of and unlikely to disappear unexpectedly.
            </p>
          </template>

          <template #default>
            <RadioQuestionOption
              title="Intended for reuse"
              value="intended"
            >
              Other people are welcome to reference this data from other datasets of the Linked Open Data web and build tools and applications querying it. <strong>By selecting this, I confirm my understanding that other people will rely on the stability and persistence of this data.</strong>
            </RadioQuestionOption>

            <RadioQuestionOption
              title="Not ready for reuse"
              value="not_ready"
            >
              The data might eventually become reusable, but is still in a turbulent state: it may change frequently, be reorganized or removed entirely. Other people are not encouraged to rely on it in their use cases just yet.
            </RadioQuestionOption>

            <RadioQuestionOption
              title="Not intended for reuse"
              value="not_intended"
            >
              This is a purely internal use case. Despite being publicly accessible, the data is not intended to be referenced from other datasets or queried from external tools and applications. Other people are not encouraged to rely on it in their use cases.
            </RadioQuestionOption>

            <RadioQuestionOption
              title="Not sure - please help decide during review"
              value="not_sure"
            >
              I am unsure which description best fits this project and would appreciate guidance during the review process.
            </RadioQuestionOption>
          </template>
        </RadioQuestion>

        <v-divider></v-divider>

        <TextQuestion
          title="What is the intended purpose of this Wikibase?"
          :placeholder="`Here are examples of the kind of information we are looking for:
- I would like to publish a dataset, so I could build an application on top of it.
- My community would like to collaboratively maintain a dataset on a topic of our interest.
- I am teaching how to use Wikibase to a group of students and plan to use this Wikibase to showcase its functionality.
- I am refining a dataset before importing it into Wikidata. It can be deleted once I’m done.
- I am building a tool for data import into Wikibase and using this Wikibase as an experimentation ground.\n\n`"
          required
          v-model="response.purpose"
          :editable="editing"
          :error-messages="errors.purpose"
        >
          <template #body>
            <p>Please describe how you intend to use this Wikibase in more detail (separate questions about the dataset, intended audience and contributors will follow).</p>
          </template>
        </TextQuestion>

        <v-divider></v-divider>

        <TextQuestion
          title="How would you describe the dataset?"
          placeholder="Describe the dataset"
          v-model="response.dataset_description"
          :editable="editing"
        >
          <template #body>
            <p><span class="font-weight-bold">If the Wikibase is intended to host a real dataset or prepare a dataset before its contribution elsewhere,</span> please briefly describe its topic or domain, estimated size and how it may grow over time, source of the data and approach to its curation.</p>
            <p>Please describe how you expect contributions to happen (manually, import, regularity, plan for bulk imports).</p>
            <p>If the dataset includes information about living people or sensitive topics, please describe how you intend to take care of it and ensure compliance with the Wikibase Cloud policies.</p>
          </template>
        </TextQuestion>

        <v-divider></v-divider>

        <TextQuestion
          title="Who is the intended audience? How will they benefit from it?"
          placeholder="Describe the intended audience and how they benefit"
          v-model="response.audience"
          :editable="editing"
        >
          <template #body>
            <p><span class="font-weight-bold">If the Wikibase is intended to host a real dataset or prepare a dataset before its contribution elsewhere,</span> please describe people or groups who meaningfully benefit from accessing and reusing this data.</p>
            <p>Do you or the contributors plan to build an application or a tool yourself? If you already have an idea for an application or a tool in mind, please share details and/or a URL.</p>
          </template>
        </TextQuestion>

        <v-divider></v-divider>

        <TextQuestion
          title="Who will contribute to this Wikibase?"
          placeholder="Describe who will contribute"
          required
          v-model="response.contributors"
          :editable="editing"
          :error-messages="errors.contributors"
        >
          <template #body>
            <p>Please describe the individual, group, or organization that you expect contributing to this project.</p>
            <ul class="mb-4">
              <li>If it's an organization, consider mentioning its mission, economical sector, field of work, approximate size.</li>
              <li>If it's an informal group or community of people, describe what brings them together.</li>
            </ul>
            <p>If relevant, mention any limitations in funding, technical capacity, hosting infrastructure, or long-term sustainability that make Wikibase Cloud necessary for this project versus another solution like Wikibase Suite.</p>
          </template>
        </TextQuestion>

        <v-divider></v-divider>

        <TextQuestion
          title="How does your Wikibase improve knowledge equity?"
          :placeholder="`Here are examples of the kind of information we are looking for:
Knowledge held by a community that has experienced racism, colonization, or other exclusion, and is rarely documented in existing reference works.
A minority language, oral tradition, or indigenous knowledge system that existing institutions have not documented or preserved.
Perspectives or histories that existing institutions (academia, museums, encyclopedias) have historically excluded, minimized, or misrepresented.\n\n`"
          v-model="response.knowledge_equity"
          :editable="editing"
        >
          <template #body>
            <p>Does this Wikibase represent a community or a body of knowledge that due to power imbalances or systemic barriers has limited means of participation or visibility in official narratives and institutions? If so, describe the community or knowledge domain, and the specific barriers - social, political, cultural, or institutional - that have kept it underrepresented or excluded.</p>
          </template>
        </TextQuestion>

        <v-divider></v-divider>

        <v-alert type="warning" text class="mb-0" icon="mdi-alert-outline">
          Please avoid sharing any personal or sensitive information. This information will be visible to WMDE employees and external members of the review committee.
        </v-alert>

        <div v-if="editing">
          <RequiredCheckbox
            v-if="editing"
            class="mt-0"
            hide-details="auto"
            :disabled="consentDisabled"
            v-model="consentGiven"
            :error-messages="errors.consent_given"
            :rules="[]"
          >
            Insofar as I voluntarily provide information here regarding special categories of personal data as defined in art. 9 of the GDPR, I consent to the collection and processing of this data for the purpose of reviewing my Wikibase Cloud instance.
          </RequiredCheckbox>
          <div class="text-caption mt-2">
            This consent may be withdrawn in writing at any time with future effect. If necessary, please send your notice of withdrawal to: Wikimedia Deutschland e.V., Tempelhofer Ufer 23-24, 10963 Berlin; email: <a href="mailto:datenschutz@wikimedia.de">datenschutz@wikimedia.de</a>.
          </div>
        </div>
      </component>
    </v-card-text>

    <v-card-actions v-if="questionnaire.can_be_edited">
      <template v-if="editing">
        <v-btn color="gray" elevation="0" @click="() => save(false)" :disabled="saving">Save</v-btn>
        <v-btn color="gray" elevation="0" @click="() => save(true)" :disabled="saving">Save & Continue Review Submission</v-btn>
      </template>
      <v-btn color="gray" v-else @click="edit">Edit Profile</v-btn>
    </v-card-actions>

    <Message ref="message" />
  </v-card>
</template>

<script>
import Message from '@/components/Components/Message.vue'
import RadioQuestion from '@/components/Pages/ManageWiki/Questionnaire/RadioQuestion.vue'
import TextQuestion from '@/components/Pages/ManageWiki/Questionnaire/TextQuestion.vue'
import RadioQuestionOption from '@/components/Pages/ManageWiki/Questionnaire/RadioQuestionOption.vue'
import RequiredCheckbox from '@/components/Components/RequiredCheckbox.vue'

const REQUIRED = {
  reuse_intention: 'Please select an option before submitting for review.',
  purpose: 'Please enter an intended purpose before submitting for review.',
  contributors: 'Please describe who will contribute before submitting for review.',
}

function isBlank (value) {
  return value === null || value === undefined || String(value).trim() === ''
}

export default {
  name: 'Questionnaire',
  components: {
    Message,
    RequiredCheckbox,
    RadioQuestionOption,
    RadioQuestion,
    TextQuestion,
  },
  props: {
    editing: {
      type: Boolean,
      required: true,
    },
    wikiId: {
      type: [Number, String],
      required: true,
    },
    questionnaire: {
      type: [Object, null],
      required: false,
      default: null,
    },
  },
  methods: {
    edit () {
      this.$router.push({ name: 'TabSettingsProfileInnerEdit', params: this.$router.params })
    },
    async save (forReview) {
      this.serverErrors = {}
      this.showRequiredErrors = forReview

      if (forReview && Object.keys(this.errors).length > 0) {
        this.focusFirstError()
        return
      }

      this.saving = true

      try {
        await this.$store.dispatch('saveWikiQuestionnaire', {
          wikiId: this.wikiId,
          response: this.response,
          consentGiven: this.consentGiven,
          forReview,
        })

        this.$refs.message.show('success', 'Your Profile has been saved.')

        // delay navigation to prevent discard dialog from showing
        await this.$nextTick()

        if (forReview) {
          this.$router.push({ name: 'TabSettingsReviewInner', params: this.$router.params })
        } else {
          this.$router.push({ name: 'TabSettingsProfileInner', params: this.$router.params })
        }
      } catch (e) {
        if (e.response?.status === 422) {
          this.serverErrors = e.response.data.errors
          this.focusFirstError()
          return
        }

        console.error(e.response)
        this.$refs.message.show('error', 'Something went wrong with saving your profile. Please try again.')
      } finally {
        this.saving = false
      }
    },
    async focusFirstError () {
      // error messages reach the inputs only on next render
      await this.$nextTick()
      const invalidField = this.$refs.form.inputs.find((input) => input.hasError)
      invalidField?.$el.querySelector('input, textarea')?.focus()
    },
    getReviewLink () {
      return this.$router.resolve({ name: 'TabSettingsReviewInner', params: this.$router.params }).href
    },
  },
  computed: {
    isDirty () {
      const saved = this.questionnaire.response ?? {}
      const inputsChanged = Object.entries(this.response)
        .some(([key, value]) => (saved[key] ?? '') !== (value ?? ''))
      const consentChanged = this.consentGiven && !this.consentDisabled
      return inputsChanged || consentChanged
    },
    consentDisabled () {
      return !!this.questionnaire.consent_given
    },
    errors () {
      const clientErrors = {}

      if (this.showRequiredErrors) {
        for (const [key, message] of Object.entries(REQUIRED)) {
          if (isBlank(this.response[key])) {
            clientErrors[key] = message
          }
        }

        if (!this.consentDisabled && !this.consentGiven) {
          clientErrors.consent_given = 'Please consent to the above.'
        }
      }

      return {
        ...clientErrors,
        ...this.serverErrors,
      }
    },
  },
  data () {
    return {
      response: {
        reuse_intention: this.questionnaire.response?.reuse_intention ?? null,
        purpose: this.questionnaire.response?.purpose ?? '',
        dataset_description: this.questionnaire.response?.dataset_description ?? '',
        audience: this.questionnaire.response?.audience ?? '',
        contributors: this.questionnaire.response?.contributors ?? '',
        knowledge_equity: this.questionnaire.response?.knowledge_equity ?? '',
      },
      consentGiven: this.questionnaire.consent_given ?? false,
      saving: false,
      message: null,
      showRequiredErrors: false,
      serverErrors: {},
    }
  },
  watch: {
    isDirty: {
      handler: function (newValue, oldValue) {
        if (newValue !== oldValue) {
          this.$emit('dirty-change', newValue)
        }
      },
      immediate: true,
    },
  },
}
</script>

<style lang="css" scoped>
.questions {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.alert--locked {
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
