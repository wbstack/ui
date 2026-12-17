<template>
  <div>
    <div>
      {{wikiTitle}}
      <v-hover v-if="suspensionActiveFrom || hasPendingReview" v-slot="{ hover }">
        <span>
          <v-chip
            v-if="!isSuspended && !hasPendingReview"
            @click="openDialog()"
            class="ml-3 px-2"
            color="warning"
            :outlined="!hover"
            small
          >
            <v-icon class="mr-1" small>mdi-clock-outline</v-icon>
            Expiring soon
          </v-chip>
          <v-chip
            v-else-if="isSuspended && hasPendingReview && isOffline"
            @click="openDialog()"
            class="ml-3 px-2"
            color="grey"
            :outlined="!hover"
            small
          >
            <v-icon class="mr-1" small>mdi-cloud-off-outline</v-icon>
            {{ suspensionReason === 'automatic_expiry' ? 'Expired' : 'Offline' }}
          </v-chip>
          <v-chip
            v-else-if="isSuspended && !hasPendingReview"
            @click="openDialog()"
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
            @click="openDialog()"
            class="ml-3 px-2"
            color="primary"
            :outlined="!hover"
            small
          >
            <v-icon class="mr-1" small>mdi-clock-outline</v-icon>
            Pending review
          </v-chip>
        </span>
      </v-hover>
      <v-hover
        v-if="isSuspended && hasPendingReview && isOffline && suspensionReason === 'automatic_expiry'"
        v-slot="{ hover }"
      >
        <v-chip
          @click="openDialog(true)"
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
    <div v-if="suspensionActiveFrom && !hasPendingReview && !isSuspended" class="mt-2">
      <span class="warning--text body-2">Will expire on {{ formattedActiveFromDate }}</span>
    </div>
    <div v-else-if="hasPendingReview && isSuspended && isOffline" class="mt-2">
      <span class="grey--text body-2">{{ suspensionReason === 'automatic_expiry' ? 'Expired on' : 'Offline since' }} {{ formattedActiveFromDate }}</span>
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
        :isOffline="isOffline"
        :showPendingReview="showPendingReview"
        :showExpired="isSuspended && isOffline && suspensionReason === 'automatic_expiry' && !showPendingReview"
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
    suspensionReason: {
      type: String,
      required: false,
    },
    isSuspended: {
      type: Boolean,
      required: true,
    },
    isOffline: {
      type: Boolean,
      required: true,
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
  },
  data () {
    return {
      expandDialog: false,
      showPendingReview: false,
    }
  },
  methods: {
    openDialog (showPendingReview = false) {
      this.showPendingReview = showPendingReview
      this.expandDialog = true
    },
  },
}
</script>
