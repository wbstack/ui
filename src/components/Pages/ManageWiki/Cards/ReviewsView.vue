<template>
    <v-card>
      <v-card-title>Your submissions</v-card-title>
      <v-card-text>
        <v-list outlined rounded>
          <v-list-item
            v-for="review in reviews"
            :key="review.id"
            two-line
          >
            <v-list-item-content>
              <v-list-item-title class="review__title">
                <span>
                  Submission from {{ formatDate(review.created_at)}}
                </span>
                <ReviewSubmissionStatus :status="review.latest_action.type"/>
              </v-list-item-title>
            </v-list-item-content>
          </v-list-item>
        </v-list>
      </v-card-text>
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
  methods: {
    formatDate (timestamp) {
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
