<template>
  <v-main>
    <v-container>
      <ReviewSubmission v-if="!hasPendingReview" :wiki-id="id" :message-ref="this.$refs.message"/>
      <ReviewsView v-if="reviews.length > 0" :submittedDate="reviews[0].created_at"></ReviewsView>
      <Message ref="message" />
    </v-container>
  </v-main>
</template>

<script>
import ReviewSubmission from '../Cards/ReviewSubmission.vue'
import ReviewsView from '../Cards/ReviewsView.vue'
import Message from '@/components/Components/Message.vue'

export default {
  name: 'Review',
  components: {
    Message,
    ReviewSubmission,
    ReviewsView,
  },
  props: [
    'id',
  ],
  // This component needs to know if there are reviews and also needs to pass it down into the view component.
  // we load all reviews for a given Wiki here and then pass them down as props rather than children accessing this data from
  // the store directly.
  computed: {
    reviews () {
      return this.$store.getters.getReviewsByWikiId(Number(this.id))
    },
    hasPendingReview () {
      return this.reviews.some(review => review.latest_action?.type === 'submitted' || review.latest_action?.type === 'review_started')
    },
  },
  created () {
    this.$store.dispatch('loadWikiReviews', this.id)
  },
}
</script>

<style scoped>
</style>
