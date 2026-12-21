import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { topSellersApi } from './api.js'
import './TopSellers.css'

function getColumnCount() {
  if (window.matchMedia('(max-width: 560px)').matches) {
    return 1
  }
  if (window.matchMedia('(max-width: 900px)').matches) {
    return 2
  }
  if (window.matchMedia('(max-width: 991px)').matches) {
    return 3
  }
  return 4
}

function TopSellers() {
  const [sellers, setSellers] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [columnCount, setColumnCount] = useState(getColumnCount)

  useEffect(() => {
    const updateColumnCount = () => setColumnCount(getColumnCount())
    window.addEventListener('resize', updateColumnCount)

    return () => {
      window.removeEventListener('resize', updateColumnCount)
    }
  }, [])

  useEffect(() => {
    const controller = new AbortController()

    topSellersApi
      .get('', { signal: controller.signal })
      .then(({ data }) => {
        const topSellers = Array.isArray(data) ? data : data?.value
        if (!Array.isArray(topSellers)) {
          throw new Error('Top sellers response did not contain a seller list.')
        }
        setSellers(topSellers)
        setLoading(false)
      })
      .catch((requestError) => {
        if (!controller.signal.aborted) {
          setError(requestError.message || 'Top sellers could not be loaded.')
          setLoading(false)
        }
      })

    return () => {
      controller.abort()
    }
  }, [])

  return (
    <section className="top-sellers" id="section-top-sellers">
      <div className="container">
        <header className="top-sellers__header">
          <h2 id="top-sellers-heading">Top Sellers</h2>
          <div className="small-border bg-color-2"></div>
        </header>

        {error ? (
          <p className="top-sellers__message" role="alert">
            {error}
          </p>
        ) : loading ? (
          <div
            className="top-sellers__loading"
            role="status"
            aria-label="Loading top sellers"
          >
            <span className="top-sellers__visually-hidden">
              Loading top sellers...
            </span>
            <ol
              className="top-sellers__list top-sellers__skeleton-list"
              aria-hidden="true"
              style={{
                gridTemplateRows: `repeat(${Math.ceil(6 / columnCount)}, minmax(0, auto))`,
              }}
            >
              {Array.from({ length: 6 }, (_, index) => (
                <li
                  className="top-sellers__item top-sellers__item--skeleton"
                  key={index}
                >
                  <span className="top-sellers__skeleton top-sellers__skeleton--rank" />
                  <span className="top-sellers__skeleton top-sellers__skeleton--avatar" />
                  <span className="top-sellers__skeleton-details">
                    <span className="top-sellers__skeleton top-sellers__skeleton--name" />
                    <span className="top-sellers__skeleton top-sellers__skeleton--price" />
                  </span>
                </li>
              ))}
            </ol>
          </div>
        ) : sellers.length === 0 ? (
          <p className="top-sellers__message" role="status">
            No top sellers are available right now.
          </p>
        ) : (
          <ol
            className="top-sellers__list"
            aria-labelledby="top-sellers-heading"
            style={{
              gridTemplateRows: `repeat(${Math.ceil(sellers.length / columnCount)}, minmax(0, auto))`,
            }}
          >
            {sellers.map((seller, index) => (
              <li
                className="top-sellers__item"
                key={seller.id ?? seller.authorId}
              >
                <span className="top-sellers__rank">{index + 1}.</span>
                <div className="top-sellers__list__image-wrapper">
                    <Link
                      className="top-sellers__image-link"
                      to={`/author/${seller.authorId}`}
                      aria-label={`View ${seller.authorName}'s profile`}
                    >
                      <img
                        className="top-sellers__image"
                        src={seller.authorImage}
                        alt=""
                        loading="lazy"
                      />
                      <i className="fa fa-check"></i>
                    </Link>
                </div>
                <div className="top-sellers__details">
                  <Link
                    className="top-sellers__name"
                    to={`/author/${seller.authorId}`}
                    title={seller.authorName}
                  >
                    {seller.authorName}
                  </Link>
                  <p className="top-sellers__price">{seller.price} ETH</p>
                </div>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  )
}

export default TopSellers
