import { useEffect, useState } from 'react'
import { newItemsApi } from './api.js'
import NFTItemsCarousel from './NFTItemsCarousel.jsx'
import './NewItemsCarousel.css'

function NewItemsCarousel() {
  const [items, setItems] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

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
              <div
                className="new-items__skeletons"
                aria-hidden="true"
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
            <NFTItemsCarousel items={items} onError={setError} />
          )}
        </div>
      </div>
    </section>
  )
}

export default NewItemsCarousel
