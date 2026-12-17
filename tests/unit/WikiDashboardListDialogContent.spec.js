import { shallowMount } from '@vue/test-utils'
import WikiDashboardListDialogContent from '@/components/Pages/Dashboard/Components/WikiDashboardListDialogContent.vue'
require('./boilerplate.js')

describe('WikiDashboardListDialogContent.vue', () => {
  const propsData = {
    formattedActiveFromDate: '11 November 2026',
    wikiDomain: 'mywayordatway.wikibase.cloud',
    wikiId: 1,
  }

  it('renders the expired message when the wiki is offline with no pending review', () => {
    const wrapper = shallowMount(WikiDashboardListDialogContent, {
      propsData: {
        ...propsData,
        hasPendingReview: false,
        isOffline: true,
      },
    })

    expect(wrapper.text()).toContain(
      `Your Wikibase ${propsData.wikiDomain} was not submitted for review within 3 months of creation and was taken offline.`,
    )
    expect(wrapper.text()).not.toContain('is expecting a review')
  })

  it('renders only the pending review message when a review is pending', () => {
    const wrapper = shallowMount(WikiDashboardListDialogContent, {
      propsData: {
        ...propsData,
        hasPendingReview: true,
        isOffline: false,
      },
    })

    expect(wrapper.text()).toContain('The Wikibase will stay online at least until the review is complete')
    expect(wrapper.text()).not.toContain('will be taken offline')
  })

  it('uses availability rather than suspension to describe an active review', () => {
    const wrapper = shallowMount(WikiDashboardListDialogContent, {
      propsData: { ...propsData, hasPendingReview: true, isOffline: false },
    })

    expect(wrapper.text()).toContain('The Wikibase will stay online')
    expect(wrapper.text()).not.toContain('stay offline')
  })

  it('shows the expired message when its pill is selected while a review is waiting', () => {
    const wrapper = shallowMount(WikiDashboardListDialogContent, {
      propsData: { ...propsData, hasPendingReview: true, isOffline: true, showExpired: true },
    })

    expect(wrapper.text()).toContain('was taken offline')
    expect(wrapper.text()).toContain('Once your application is picked up for review')
    expect(wrapper.text()).toContain('Wikibase Suite')
    expect(wrapper.text()).not.toContain('is expecting a review')
  })

  it('shows the pending review message for the selected pill when offline', () => {
    const wrapper = shallowMount(WikiDashboardListDialogContent, {
      propsData: { ...propsData, hasPendingReview: true, isOffline: true, showPendingReview: true },
    })

    expect(wrapper.text()).toContain(`Your Wikibase ${propsData.wikiDomain} is expecting a review. Once your application is picked up, we will temporarily restore your Wikibase so you can address any outstanding issues before it goes through compliance review.`)
    expect(wrapper.text()).not.toContain('submit it for review')
  })

  it('keeps the existing message for other offline cases', () => {
    const wrapper = shallowMount(WikiDashboardListDialogContent, {
      propsData: { ...propsData, hasPendingReview: true, isOffline: true },
    })

    expect(wrapper.text()).toContain(`your Wikibase ${propsData.wikiDomain} will be taken offline on ${propsData.formattedActiveFromDate}`)
  })
})
