<template>
  <v-card>
    <v-card-title>Status information</v-card-title>
    <v-card-text v-if="!hasPendingReview || showExpired">
      Under our <ExternalLink url="/hosting-policy">hosting policy</ExternalLink>, Wikibases are temporary by default. Your Wikibase <strong>{{ wikiDomain }}</strong> was not submitted for review within 3 months of creation and was taken offline. To restore it, <ExternalLink :url="`/wikis/manage/${this.wikiId}/review`">submit it for review</ExternalLink>. Once your application is picked up for review, we will temporarily restore your Wikibase so you can address any outstanding issues before it goes through compliance review. <br/><br/>
      To keep your Wikibase running outside Wikibase Cloud, you can host it yourself with <ExternalLink url="https://github.com/wmde/wikibase-suite/blob/main/README.md">Wikibase Suite</ExternalLink> or ask one of the <ExternalLink url="https://wikiba.se/additional-support/">support providers</ExternalLink> to host it for you.
    </v-card-text>
    <v-card-text v-else-if="hasPendingReview && !isOffline">
      Your Wikibase <strong>{{ wikiDomain }}</strong> is expecting a review. Once it's reviewed, we'll let you know the outcome and what happens next. The Wikibase will stay online at least until the review is complete.
    </v-card-text>
    <v-card-text v-else-if="hasPendingReview && isOffline && showPendingReview">
      Your Wikibase <strong>{{ wikiDomain }}</strong> is expecting a review. Once your application is picked up, we will temporarily restore your Wikibase so you can address any outstanding issues before it goes through compliance review.
    </v-card-text>
    <v-card-text v-else-if="hasPendingReview && isOffline">
      Under our <ExternalLink url="/hosting-policy">hosting policy</ExternalLink>, Wikibases are temporary by default. Unless submitted for review, your Wikibase <strong>{{ wikiDomain }}</strong> will be taken offline on {{ formattedActiveFromDate }}. If you want to keep it online, please <ExternalLink :url="`/wikis/manage/${this.wikiId}/review`">submit it for review</ExternalLink>.
    </v-card-text>
    <v-divider />
    <v-card-actions class="justify-end">
      <v-btn
        color="primary"
        text
        @click='close'
      >Close</v-btn>
    </v-card-actions>
  </v-card>
</template>

<script>
import ExternalLink from '../../../Components/ExternalLink.vue'

export default {
  name: 'WikiDashboardListDialog',
  components: {
    ExternalLink,
  },
  props: {
    hasPendingReview: {
      type: Boolean,
      required: false,
    },
    isOffline: {
      type: Boolean,
      required: true,
    },
    showPendingReview: {
      type: Boolean,
      default: false,
    },
    showExpired: {
      type: Boolean,
      default: false,
    },
    formattedActiveFromDate: {
      type: String,
      required: true,
    },
    wikiDomain: {
      type: String,
      required: true,
    },
    wikiId: {
      type: Number,
      required: true,
    },
  },
  methods: {
    close () {
      this.$emit('close')
    },
  },
}
</script>
