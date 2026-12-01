import { describe, vi, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import SectionReviews from '~/components/hero/SectionReviews.vue'
import type { select } from 'firebase-functions/params'

const reviews = vi.hoisted(() => {
  return vi.fn(() => ({
    reviews: [] as Review[],
    selectedReview: {} as Review,
    selectReview: (review: Review) => review
  }))
})

vi.mock('~/composables/reviews.ts', async (importActual) => {
  const actual = await importActual<typeof import('~/composables/reviews.ts')>()
  return {
    ...actual,
    useReviewsComposable: reviews
  }
})

describe('HeroSectionReviews', () => {
  it('should render component', async () => {
    const component = await mountSuspended(SectionReviews)
    expect(component).toBeDefined()
    expect(component.findAll('article').length).toBe(0)
    expect(component.find('h3').exists()).toBe(true)
  })
  
  it.each(
    [
      {
        title: 'reviews but selected review is undefined',
        selectedReviewData: undefined,
        reviewsData: [
          {
            comment: 'Great!',
            rating: 1,
            reviewer: {
              avatar: '',
              familyName: 'Doe',
              givenName: 'John',
              name: 'John Doe',
              title: 'Mr'
            }
          }
        ] as Review[]
      },
      {
        title: 'reviews and selected review',
        selectedReviewData: {
          comment: 'Great!',
          rating: 1,
          reviewer: {
            avatar: '',
            familyName: 'Doe',
            givenName: 'John',
            name: 'John Doe',
            title: 'Mr'
          }
        },
        reviewsData: [
          {
            comment: 'Great!',
            rating: 1,
            reviewer: {
              avatar: '',
              familyName: 'Doe',
              givenName: 'John',
              name: 'John Doe',
              title: 'Mr'
            }
          }
        ] as Review[]
      },
    ]
  )('should render with $title', async ({ reviewsData, selectedReviewData }) => {
    const clickShowReviews = vi.fn((review: Review) => review)
    
    // @ts-ignore edge testing
    reviews.mockReturnValue({ 
      reviews: reviewsData, 
      selectedReview: selectedReviewData,
      selectReview: clickShowReviews
    })

    const component = await mountSuspended(SectionReviews)
    
    const articles = component.findAll('article')
    expect(articles.length).toBe(reviewsData.length)
    
    articles.forEach(async article => {
      expect(article.find('div[class^="font-thin leading-5 text-sm w-full h-25 overflow-hidden text-ellipsis"]').exists()).toBe(true)
      
      void article.trigger('click')
      expect(clickShowReviews).toHaveBeenCalled()
      console.log(article.html())
      expect(article.find('div[class^="font-thin leading-5 text-sm w-full h-25 overflow-scroll"]').exists()).toBe(true)
    })
    
    articles.forEach(article => {
      const imageEl = article.find('img')
      expect(imageEl.exists()).toBe(true)
      expect(imageEl.attributes('alt')).toBeDefined()
    })
  })
})
