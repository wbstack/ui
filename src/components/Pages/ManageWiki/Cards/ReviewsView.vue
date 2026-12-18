<template>
    <v-card>
      <v-card-title>Your submissions</v-card-title>
      <v-card-text>
        <v-card
          v-for="(review, index) in reviews"
          :key="review.id"
          outlined
          :class="index > 0 ? 'mt-4' : null"
        >
          <v-card-title class="review__title">
            <span>
                Submission from {{ formatDate(review.created_at)}}
              </span>
            <ReviewSubmissionStatus :status="review.latest_action.type"/>
          </v-card-title>
          <v-card-actions v-if="review.latest_action.type === 'submitted'">
            <v-btn color="error" text small @click="cancelReview = review">Cancel</v-btn>
          </v-card-actions>
        </v-card>
      </v-card-text>

      <v-dialog v-model="showCancelDialog" width="300">
        <v-card>
          <v-card-title>Cancel submission from <span>{{ formatDate(cancelReview?.created_at) }}</span>?</v-card-title>
          <v-card-text>
            To cancel your submission, please send an email to:
            <a href="mailto:wikibase.cloud.review@wikimedia.de">wikibase.cloud.review@wikimedia.de</a>
          </v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn
              text
              @click="showCancelDialog = false"
            >Close</v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-card>
</template>

<script>
import ReviewSubmissionStatus from '@/components/Components/ReviewSubmissionStatus.vue'

export default {
  name: 'ReviewsView',
  components: { ReviewSubmissionStatus },
  props: {
    reviews: {
      type: Array,
      required: true,
    },
  },
  data () {
    return {
      cancelReview: null,
    }
  },
  computed: {
    showCancelDialog: {
      get () { return this.cancelReview !== null },
      set (open) { if (!open) this.cancelReview = null },
    },
  },
  methods: {
    formatDate (timestamp) {
      if (!timestamp) {
        return ''
      }

      return (new Date(timestamp)).toISOString().substring(0, 10)
    },
  },
}
</script>

<style lang="css" scoped>
.review__title {
  display: flex;
  flex-flow: row wrap;
  row-gap: 10px;
  column-gap: 16px;
  align-items: center;
  justify-content: space-between;
}

.review__title span:first-child {
  font-size: 1.125rem;
  font-weight: 500;
}
</style>
