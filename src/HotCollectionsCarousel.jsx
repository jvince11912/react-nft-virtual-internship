import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import $ from 'jquery'
import api from './api.js'
import './HotCollectionsCarousel.css'
import 'owl.carousel/dist/assets/owl.carousel.css'

if (typeof window !== 'undefined') {
  window.$ = $
  window.jQuery = $
}

function HotCollectionsCarousel() {
  const [collections, setCollections] = useState([])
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
            loop: collections.length > 3,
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
          setError(carouselError.message || 'The carousel could not be initialized.')
        }
      }
    }

    if (collections.length) {
      initializeCarousel()
    }

    return () => {
      active = false
      if (carousel?.data('owl.carousel')) {
        carousel.trigger('destroy.owl.carousel')
      }
    }
  }, [collections])

  useEffect(() => {
    const controller = new AbortController()

    api
      .get('', { signal: controller.signal })
      .then(({ data }) => {
        const items = Array.isArray(data) ? data : data?.value
        if (!Array.isArray(items)) {
          throw new Error('Hot collections response did not contain a collection list.')
        }
        setCollections(items)
        setLoading(false)
      })
      .catch((requestError) => {
        if (!controller.signal.aborted) {
          setError(requestError.message || 'Hot collections could not be loaded.')
          setLoading(false)
        }
      })

    return () => {
      controller.abort()
    }
  }, [])

  return (
    <section className="hot-collections" id="section-collections">
      <div className="container">
        <div className="row">
          <header className="hot-collections__header">            
            <h2>Hot Collections</h2>
            <div className="small-border bg-color-2"></div>
          </header>

          {error ? (
            <p className="hot-collections__message" role="alert">
              {error}
            </p>
          ) : loading ? (
            <div
              className="hot-collections__loading"
              role="status"
              aria-label="Loading hot collections"
            >
              <span className="hot-collections__visually-hidden">
                Loading collections...
              </span>
              <div className="hot-collections__skeletons" aria-hidden="true">
                {Array.from({ length: 4 }, (_, index) => (
                  <div
                    className="hot-collection-card hot-collection-card--skeleton"
                    key={index}
                  >
                    <div className="hot-collection-skeleton hot-collection-skeleton__artwork" />
                    <div className="hot-collection-card__details">
                      <div className="hot-collection__author">
                        <div className="hot-collection-skeleton hot-collection-skeleton__avatar" />
                      </div>
                      <div className="hot-collection-card__skeleton-copy">
                        <div className="hot-collection-skeleton hot-collection-skeleton__title" />
                        <div className="hot-collection-skeleton hot-collection-skeleton__subtitle" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : !collections.length ? (
            <p className="hot-collections__message" role="status">
              No hot collections are available right now.
            </p>
          ) : (
            <div
              className="owl-carousel owl-theme collection-carousel"
              ref={carouselRef}
            >
              {collections.map((collection) => (
                <article className="hot-collection-card" key={collection.id}>
                   <Link to={`/item-details/${collection.nftId}`}>
                    <img
                      className="hot-collection-card__artwork"
                      src={collection.nftImage}
                      alt={`${collection.title} NFT collection`}
                      loading="lazy"
                    />
                  </Link>
                  <div className="hot-collection-card__details">
                    <div className="hot-collection__author">
                        <Link
                        to={`/author/${collection.authorId}`}
                        aria-label="View author profile"
                      >
                        <img
                          className="hot-collection-card__avatar"
                          src={collection.authorImage}
                          alt=""
                          loading="lazy"
                        />
                        <i className="fa fa-check"></i>
                      </Link>
                    </div>
                    <div>
                      <h4>{collection.title}</h4>
                      <p>ERC-{collection.code}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default HotCollectionsCarousel
