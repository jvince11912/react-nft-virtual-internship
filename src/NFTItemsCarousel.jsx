import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import $ from 'jquery'
import Countdown from './Countdown.jsx'
import './NFTItemsCarousel.css'

if (typeof window !== 'undefined') {
  window.$ = $
  window.jQuery = $
}

function NFTItemsCarousel({ items, onError, layout = 'carousel' }) {
  const carouselRef = useRef(null)

  useEffect(() => {
    if (layout === 'grid') return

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
          onError(
            carouselError.message ||
              'The new items carousel could not be initialized.',
          )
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
  }, [items, layout, onError])

  const carouselClassName =
    layout === 'grid'
      ? 'nft-items-grid collection-carousel'
      : 'owl-carousel owl-theme collection-carousel'

  return (
    <div className={carouselClassName} ref={carouselRef}>
      {items.map((item) => (
        <div className="nft__item" key={item.id}>
          <div className="author_list_pp">
            <Link
              to={`/author/${item.authorId}`}
              aria-label={`View ${item.authorName || 'author'}'s profile`}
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
              <i className="fa fa-check" aria-hidden="true"></i>
            </Link>
          </div>
          <article className="nft_collection-card">
            <Countdown expiryDate={item.expiryDate} />
            <Link
              className="nft-collection-card__artwork-link"
              to={`/item-details/${item.nftId}`}
            >
              <img
                className="nft-collection-card__artwork"
                src={item.nftImage}
                alt={`${item.title} NFT`}
                loading="lazy"
              />             
            </Link>
            <div className="nft-collection-card__details">
              <div className="nft__item_info">
                <Link
                  to={`/item-details/${item.nftId}`}
                  title={item.title}
                >
                  <h4 title={item.title}>{item.title}</h4>
                </Link>
                <div className="nft__item_price">{item.price} ETH</div>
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
  )
}

export default NFTItemsCarousel
