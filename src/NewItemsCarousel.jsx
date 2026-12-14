import { useEffect, useRef, useState } from 'react'
import $ from 'jquery'
import Countdown from './Countdown.jsx'
import { newItemsApi } from './api.js'
import './NewItemsCarousel.css'

if (typeof window !== 'undefined') {
  window.$ = $
  window.jQuery = $
}

function NewItemsCarousel() {
  const [items, setItems] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const carouselRef = useRef(null)

  useEffect(() => {
    let active = true
    let carousel

    const initializeCarousel = async () => {
      try {
        await import('owl.carousel')
        if (active && carouselRef.current) {
          carousel = $(carouselRef.current)
          carousel.owlCarousel({
            loop: items.length > 4,
            margin: 20,
            nav: true,
            navText: [
              '<span aria-label="Previous">‹</span>',
              '<span aria-label="Next">›</span>',
            ],
            dots: true,
            responsive: {
              0: { items: 1 },
              560: { items: 2 },
              900: { items: 3 },
              1199: { items: 4 },
            },
          })
        }
      } catch (carouselError) {
        if (active) {
          setError(carouselError.message || 'The new items carousel could not be initialized.')
        }
      }
    }

    if (items.length) {
      initializeCarousel()
    }

    return () => {
      active = false
      if (carousel?.data('owl.carousel')) {
        carousel.trigger('destroy.owl.carousel')
      }
    }
  }, [items])

  useEffect(() => {
    const carouselElement = carouselRef.current
    if (!carouselElement) return

    const updateCardHeights = () => {
      const cards = Array.from(carouselElement.querySelectorAll('.nft__item'))
      if (!cards.length) return

      cards.forEach((card) => {
        card.style.height = 'auto'
      })

      const cardHeight =
        Math.max(...cards.map((card) => card.getBoundingClientRect().height)) * 1.15

      cards.forEach((card) => {
        card.style.height = `${cardHeight}px`
      })
    }

    const resizeObserver = new ResizeObserver(updateCardHeights)
    const observeCards = (element) => {
      if (!(element instanceof Element)) return

      if (element.matches('.nft__item')) {
        resizeObserver.observe(element)
      }

      element.querySelectorAll('.nft__item').forEach((card) => {
        resizeObserver.observe(card)
      })
    }

    observeCards(carouselElement)
    updateCardHeights()

    const mutationObserver = new MutationObserver((records) => {
      records.forEach(({ addedNodes }) => {
        addedNodes.forEach(observeCards)
      })
      updateCardHeights()
    })
    mutationObserver.observe(carouselElement, { childList: true, subtree: true })

    return () => {
      resizeObserver.disconnect()
      mutationObserver.disconnect()
    }
  }, [items])

  useEffect(() => {
    const controller = new AbortController()

    newItemsApi
      .get('', { signal: controller.signal })
      .then(({ data }) => {
        const newItems = Array.isArray(data) ? data : data?.value
        if (!Array.isArray(newItems)) {
          throw new Error('New items response did not contain an item list.')
        }
        setItems(newItems)
        setLoading(false)
      })
      .catch((requestError) => {
        if (!controller.signal.aborted) {
          setError(requestError.message || 'New items could not be loaded.')
          setLoading(false)
        }
      })

    return () => {
      controller.abort()
    }
  }, [])

  return (
    <section className="new-items" id="section-items">
      <div className="container">
        <div className="row">
          <header className="new-items__header">
            <h2>New Items</h2>
            <div className="small-border bg-color-2"></div>
          </header>

          {error ? (
            <p className="new-items__message" role="alert">
              {error}
            </p>
          ) : loading ? (
            <div
              className="new-items__loading"
              role="status"
              aria-label="Loading new items"
            >
              <span className="new-items__visually-hidden">
                Loading new items...
              </span>
              <div
                className="new-items__skeletons"
                aria-hidden="true"
                ref={carouselRef}
              >
                {Array.from({ length: 4 }, (_, index) => (
                  <div
                    className="nft__item new-items__skeleton-card"
                    key={index}
                  >
                    <div className="new-items__skeleton new-items__skeleton--avatar" />
                    <article className="nft_collection-card">
                      <div className="new-items__skeleton new-items__skeleton--artwork" />
                      <div className="new-items__skeleton-details">
                        <div className="new-items__skeleton-copy">
                          <div className="new-items__skeleton new-items__skeleton--title" />
                          <div className="new-items__skeleton new-items__skeleton--price" />
                        </div>
                        <div className="new-items__skeleton new-items__skeleton--likes" />
                      </div>
                    </article>
                  </div>
                ))}
              </div>
            </div>
          ) : !items.length ? (
            <p className="new-items__message" role="status">
              No new items are available right now.
            </p>
          ) : (
            <div
              className="owl-carousel owl-theme collection-carousel"
              ref={carouselRef}
            >
              {items.map((item) => (
                <div className="nft__item" key={item.id}>
                  <div className="author_list_pp">
                    <a
                      href={`/author/${item.authorId}`}
                      data-bs-toggle="tooltip"
                      data-bs-placement="top"
                      title=""
                    >
                      <img
                        className="nft-collection-card__avatar"
                        src={item.authorImage}
                        alt=""
                        loading="lazy"
                      />
                    </a>
                  </div>
                  <article className="nft_collection-card">
                    <Countdown expiryDate={item.expiryDate} />
                    <a href={`/item-details/${item.nftId}`}>
                      <img
                        className="nft-collection-card__artwork"
                        src={item.nftImage}
                        alt={`${item.title} NFT`}
                        loading="lazy"
                      />
                    </a>
                    <div className="nft-collection-card__details">
                      <div className="nft__item_info">
                        <a href={`/item-details/${item.nftId}`}>
                          <h4>{item.title}</h4>
                        </a>
                        <div className="nft__item_price"> 
                            {item.price} ETH
                        </div>
                      </div>
                      <div className="nft__item_like">
                        <i className="fas fa-heart"></i>
                        <span>{item.likes}</span>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default NewItemsCarousel
