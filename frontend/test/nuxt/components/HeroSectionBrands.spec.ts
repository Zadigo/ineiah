import { vi, describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import SectionBrands from '~/components/hero/SectionBrands.vue'


vi.mock('~/components/hero/Brand.vue', () => ({
  default: defineComponent({
    name: 'HeroBrand',
    template: '<div data-test-id="section-brands" />'
  })
}))

describe('HeroSectionBrands', () => {
  it('should render component', async () => {
    const component = await mountSuspended(SectionBrands)
    expect(component).toBeDefined()
  })

  it('should have required sections', async () => {
    const component = await mountSuspended(SectionBrands)
    expect(component.find('h3').exists()).toBe(true)
    expect(component.find('[data-test-id="section-brands"]').exists()).toBe(true)
    expect(component.findAll('[data-test-id="section-brands"]').length).toBe(4)
  })
})
