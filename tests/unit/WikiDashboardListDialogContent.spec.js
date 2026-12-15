import { shallowMount } from '@vue/test-utils'
import WikiDashboardListDialogContent from '@/components/Pages/Dashboard/Components/WikiDashboardListDialogContent.vue'
require('./boilerplate.js')

describe('WikiDashboardListDialogContent.vue', () => {
  const propsData = {
    formattedActiveFromDate: '11 November 2026',
    wikiDomain: 'mywayordatway.wikibase.cloud',
    wikiId: 1,
  }

  it('renders only the expiry message when there is no pending review', () => {
    const wrapper = shallowMount(WikiDashboardListDialogContent, {
      propsData: {
        ...propsData,
        hasPendingReview: false,
        isSuspended: false,
        isOffline: false,
      },
    })

    expect(wrapper.text()).toContain(
      `your Wikibase ${propsData.wikiDomain} will be taken offline on ${propsData.formattedActiveFromDate}`,
    )
    expect(wrapper.text()).not.toContain('is expecting a review')
  })

  it('renders only the pending review message when a review is pending', () => {
    const wrapper = shallowMount(WikiDashboardListDialogContent, {
      propsData: {
        ...propsData,
        hasPendingReview: true,
        isSuspended: false,
        isOffline: false,
      },
    })

    expect(wrapper.text()).toContain('Your instance will stay online while we are reviewing your submission')
    expect(wrapper.text()).not.toContain('will be taken offline')
  })

  it('uses availability rather than suspension to describe an active review', () => {
    const wrapper = shallowMount(WikiDashboardListDialogContent, {
      propsData: { ...propsData, hasPendingReview: true, isSuspended: true, isOffline: false },
    })

    expect(wrapper.text()).toContain('Your instance will stay online')
    expect(wrapper.text()).not.toContain('stay offline')
  })

  it('shows the offline message while a review is waiting', () => {
    const wrapper = shallowMount(WikiDashboardListDialogContent, {
      propsData: { ...propsData, hasPendingReview: true, isSuspended: true, isOffline: true },
    })

    expect(wrapper.text()).toContain('Your instance will stay offline until the committee begins reviewing')
  })
})
