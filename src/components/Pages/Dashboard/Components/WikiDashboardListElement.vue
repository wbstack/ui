<template>
  <div>
    <div>
      {{wikiTitle}}
      <v-hover v-slot="{ hover }">
        <v-chip
          v-if="!isSuspended && !hasPendingReview"
          @click="expandDialog = true"
          class="ml-3 px-2"
          color="warning"
          :outlined="!hover"
          small
        >
          <v-icon class="mr-1" small>mdi-clock-outline</v-icon>
          Expiring soon
        </v-chip>
        <v-chip
          v-else-if="isSuspended && hasPendingReview"
          @click="expandDialog = true"
          class="ml-3 px-2"
          color="grey"
          :outlined="!hover"
          small
        >
          <v-icon class="mr-1" small>mdi-cloud-off-outline</v-icon>
          Offline
        </v-chip>
        <v-chip
          v-else-if="isSuspended && !hasPendingReview"
          @click="expandDialog = true"
          class="ml-3 px-2"
          color="grey"
          :outlined="!hover"
          small
        >
          <v-icon class="mr-1" small>mdi-cloud-off-outline</v-icon>
          Expired
        </v-chip>
        <v-chip
          v-else
          @click="expandDialog = true"
          class="ml-3 px-2"
          color="primary"
          :outlined="!hover"
          small
        >
          <v-icon class="mr-1" small>mdi-clock-outline</v-icon>
          Pending review
        </v-chip>
      </v-hover>
    </div>
    <div v-if="!hasPendingReview && !isSuspended" class="mt-2">
      <span class="warning--text body-2">Will expire on {{ formattedActiveFromDate }}</span>
    </div>
    <div v-else-if="hasPendingReview && isSuspended" class="mt-2">
      <span class="grey--text body-2">Offline since {{ formattedActiveFromDate }}</span>
    </div>
    <div v-else-if="!hasPendingReview && isSuspended" class="mt-2">
      <span class="grey--text body-2">Expired on {{ formattedActiveFromDate }}</span>
    </div>
    <v-dialog value="true" width="564" v-model="expandDialog">
      <WikiDashboardListDialogContent
        :hasPendingReview="hasPendingReview"
        :formattedActiveFromDate="formattedActiveFromDate"
        :wikiDomain="wikiDomain"
        :wikiId="wikiId"
        :isSuspended="isSuspended"
        @close="expandDialog=false" />
    </v-dialog>
  </div>
</template>

<script>
import WikiDashboardListDialogContent from './WikiDashboardListDialogContent.vue'

export default {
  name: 'WikiDashboardListElement',
  components: {
    WikiDashboardListDialogContent,
  },
  props: {
    wikiTitle: {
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
    suspensionActiveFrom: {
      type: String,
      required: false,
    },
    hasPendingReview: {
      type: Boolean,
      required: false,
    },
    reviewSubmittedBeforeExpiry: {
      type: Boolean,
      required: false,
    },
  },
  computed: {
    formattedActiveFromDate () {
      const date = new Date(this.suspensionActiveFrom)
      return date.toLocaleDateString(
        'en-GB',
        { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' },
      )
    },
    isSuspended () {
      const date = new Date(this.suspensionActiveFrom)
      return date <= (new Date())
    },
  },
  data () {
    return {
      expandDialog: false,
    }
  },
}
</script>
