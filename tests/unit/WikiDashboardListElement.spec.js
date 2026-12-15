import { shallowMount } from '@vue/test-utils'
import WikiDashboardListElement from '@/components/Pages/Dashboard/Components/WikiDashboardListElement.vue'
require('./boilerplate.js')

describe('WikiDashboardListElement.vue', () => {
  const mountWiki = (propsData = {}) => shallowMount(WikiDashboardListElement, {
    propsData: {
      wikiTitle: 'Foobar',
      wikiDomain: 'foobar.wikibase.cloud',
      wikiId: 1,
      suspensionActiveFrom: '2026-11-11T00:00:00Z',
      hasPendingReview: false,
      isSuspended: false,
      isOffline: false,
      ...propsData,
    },
  })

  it('shows an expiry notice before suspension', () => {
    const wrapper = mountWiki()

    expect(wrapper.text()).toContain('Expiring soon')
  })

  it('shows an expired notice when there is no pending review', () => {
    const wrapper = mountWiki({ isSuspended: true, isOffline: true })

    expect(wrapper.text()).toContain('Expired')
  })

  it('shows pending review before suspension', () => {
    const wrapper = mountWiki({ hasPendingReview: true })

    expect(wrapper.text()).toContain('Pending review')
  })

  it('shows pending review when an expired wiki is online during review', () => {
    const wrapper = mountWiki({ hasPendingReview: true, isSuspended: true })

    expect(wrapper.text()).toContain('Pending review')
    expect(wrapper.text()).not.toContain('Offline')
    expect(wrapper.findComponent({ name: 'WikiDashboardListDialog' }).props('isSuspended')).toBe(true)
    expect(wrapper.findComponent({ name: 'WikiDashboardListDialog' }).props('isOffline')).toBe(false)
  })

  it('shows an offline notice for a suspended wiki with a pending review', () => {
    const wrapper = mountWiki({
      hasPendingReview: true,
      isSuspended: true,
      isOffline: true,
      suspensionReason: 'tou_violation',
    })

    expect(wrapper.text()).toContain('Offline')
  })

  it('shows expired and pending review for an offline wiki with an automatic expiry', () => {
    const wrapper = mountWiki({
      hasPendingReview: true,
      isSuspended: true,
      isOffline: true,
      suspensionReason: 'automatic_expiry',
    })

    expect(wrapper.text()).toContain('Expired')
    expect(wrapper.text()).toContain('Pending review')
    expect(wrapper.text()).toContain('Expired on 11 November 2026')
    expect(wrapper.findComponent({ name: 'WikiDashboardListDialog' }).props('isOffline')).toBe(true)
  })

  it('does not show an expiry notice when there is no suspension', () => {
    const wrapper = mountWiki({ suspensionActiveFrom: undefined })

    expect(wrapper.text()).not.toMatch(/Expir|Invalid Date/)
  })
})
