import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Header from './Header.jsx'
import { exploreItemsApi } from './api.js'
import NFTItemsCarousel from './NFTItemsCarousel.jsx'
import './ExplorePage.css'
import './NewItemsCarousel.css'

const INITIAL_ITEM_COUNT = 8
const LOAD_MORE_COUNT = 4

function ExplorePage() {
  const [items, setItems] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('default')
  const [visibleCount, setVisibleCount] = useState(INITIAL_ITEM_COUNT)

  useEffect(() => {
    const controller = new AbortController()

    exploreItemsApi
      .get('', {
        signal: controller.signal,
        params: filter === 'default' ? undefined : { filter },
      })
      .then(({ data }) => {
        const exploreItems = Array.isArray(data) ? data : data?.value
        if (!Array.isArray(exploreItems)) {
          throw new Error('Explore response did not contain an item lisst.')
        }
        setItems(exploreItems)
        setLoading(false)
      })
      .catch((requestError) => {
        if (!controller.signal.aborted) {
          setError(requestError.message || 'Explore items cannnot not be loaded.')
          setLoading(false)
        }
      })

    return () => {
      controller.abort()
    }
  }, [filter])

  const visibleItems = items.slice(0, visibleCount)
  const hasMoreItems = visibleCount < items.length

  return (
    <>
      <Header />
        <div id="wrapper">
          <div className="no-bottom no-top" id="content">
              <div id="top"></div>
              <section
                id="subheader"
                className="text-light explore-page__hero">
                  <div className="center-y relative text-center">
                      <div className="container">
                          <div className="row">
                              <div className="col-md-12 text-center">
                                  <h1>Explore</h1>
                              </div> 
                          </div>
                        </div>
                      </div>
                </section>
               <section
                className="explore-page__items"
                aria-label="Explore items"
              >
                <div className="container">
                  <div className="row"> 
                            <select
                              id="filter-items"
                              aria-label="Sort items"
                              value={filter}
                              onChange={(event) => {
                                setLoading(true)
                                setError('')
                                setVisibleCount(INITIAL_ITEM_COUNT)
                                setFilter(event.target.value)
                              }}
                            >
                              <option value="default">Default</option>
                              <option value="price_low_to_high">Price, Low to High</option>
                              <option value="price_high_to_low">Price, High to Low</option>
                              <option value="likes_high_to_low">Most liked</option>
                            </select> 
                        {error ? (
                          <p className="new-items__message" role="alert">
                            {error}
                          </p>
                        ) : loading ? (
                          <div
                            className="new-items__loading"
                            role="status"
                            aria-label="Loading explore items"
                          >
                            <div
                              className="new-items__skeletons explore-page__skeletons"
                              aria-hidden="true"
                            >
                              {Array.from({ length: INITIAL_ITEM_COUNT }, (_, index) => (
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
                        ) : items.length === 0 ? (
                          <p className="new-items__message" role="status">
                            No explore items are available right now.
                          </p>
                        ) : (
                          <>
                            <NFTItemsCarousel
                              items={visibleItems}
                              onError={setError}
                              layout="grid"
                            />
                            {hasMoreItems && (
                              <div className="row">
                                <div className="col-md-12 text-center">
                                  <Link
                                    id="loadmore"
                                    className="btn-main wow fadeInUp lead"
                                    to="/explore"
                                    style={{ visibility: 'visible' }}
                                    onClick={(event) => {
                                      event.preventDefault()
                                      setVisibleCount((count) =>
                                        Math.min(
                                          count + LOAD_MORE_COUNT,
                                          items.length,
                                        ),
                                      )
                                    }}
                                  >
                                    Load more
                                  </Link>
                                </div>
                              </div>
                            )}
                          </>
                        )}
                      
                    </div>
                </div>
                </section>
          </div>
        </div> 
    </>
  )
}

export default ExplorePage
