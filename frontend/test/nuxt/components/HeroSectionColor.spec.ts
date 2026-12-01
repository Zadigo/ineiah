import { vi, describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import SectionColor from '~/components/hero/SectionColor.vue'


vi.mock('~/composables/business/base.ts', async (importOriginal) => {
  const actual = await importOriginal<typeof import('~/composables/business/base.ts')>()
  return {
    ...actual,
    useBusinessDetails: vi.fn(() => ({
      get: vi.fn(() => 'Simple value')
    }))
  }
})

describe('Hero SectionColor', () => {
  it('should render component', async () => {
    const component = await mountSuspended(SectionColor, {
      props: {
        image: '/images/hero/hero-ineiah.jpg'
      }
    })
    expect(component).toBeDefined()
  })

  it('should have title', async () => {
    const component = await mountSuspended(SectionColor, {
      props: {
        image: '/images/hero/hero-ineiah.jpg'
      }
    })
    expect(component.find('h2').exists()).toBe(true)
  })

  it('should have image', async () => {
    const component = await mountSuspended(SectionColor, {
      props: {
        image: '/images/hero/hero-ineiah.jpg'
      }
    })

    const imageEl = component.find('img')
    expect(imageEl.exists()).toBe(true)
    expect(imageEl.attributes('src')).toBeDefined()
    expect(imageEl.attributes('alt')).toBeDefined()
  })
})
