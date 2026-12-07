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
          <Profile :editing="editing"/>
        </v-col>
      </v-row>
    </v-container>
  </v-main>
</template>

<script>
import Details from '~/components/Pages/ManageWiki/Cards/Details'
import Profile from '@/components/Pages/ManageWiki/Cards/Profile.vue'

export default {
  name: 'ManageWiki',
  components: {
    Details,
    Profile,
  },
  computed: {
    wikiId: function () {
      return this.$route.params.id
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
