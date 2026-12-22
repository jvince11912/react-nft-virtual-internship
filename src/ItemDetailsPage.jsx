import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Header from './Header.jsx'
import { detailsApi } from './api.js'
import ethereumIcon from '../static/media/ethereum.df265e367364f285053a1285ad8d418d.svg'
import './ItemDetailsPage.css'

function ItemDetailsPage({ nftId }) {
  const [result, setResult] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    detailsApi
      .get('', {
        signal: controller.signal,
        params: { nftId },
      })
      .then(({ data }) => {
        const details = data?.value ?? data
        if (!details || !details.nftImage || !details.title) {
          throw new Error('Item details ID not found or response did not contain required fields.')
        }
        setResult({ nftId, item: details })
      })
      .catch((requestError) => {
        if (!controller.signal.aborted) {
          setResult({
            nftId,
            error: requestError.message || 'Item details could not be loaded.',
          })
        }
      })

    return () => controller.abort()
  }, [nftId])

  const isCurrentResult = result?.nftId === nftId
  const item = isCurrentResult ? result.item : null
  const error = isCurrentResult ? result.error : ''
  const loading = !isCurrentResult

  return (
    <>
      <Header />
      <main className="item-details-page">
        <div className="container">
          {error ? (
            <p className="item-details-page__message" role="alert">
              {error}
            </p>
          ) : loading ? (
            <div
              className="item-details-page__loading"
              role="status"
              aria-label="Loading item details"
            >
              <span className="item-details-page__visually-hidden">
                Loading item details...
              </span>
              <div className="item-details-page__layout" aria-hidden="true">
                <div className="item-details-page__image-wrap">
                  <div className="item-details-page__skeleton item-details-page__skeleton-artwork" />
                </div>
                <div className="item-details-page__info">
                  <div className="item-details-page__skeleton-title">
                    <span className="item-details-page__skeleton item-details-page__skeleton-heading" />
                    <span className="item-details-page__skeleton item-details-page__skeleton-tag" />
                  </div>
                  <div className="item-details-page__skeleton-counts">
                    <span className="item-details-page__skeleton item-details-page__skeleton-count" />
                    <span className="item-details-page__skeleton item-details-page__skeleton-count" />
                  </div>
                  <div className="item-details-page__skeleton-description">
                    <span className="item-details-page__skeleton" />
                    <span className="item-details-page__skeleton" />
                    <span className="item-details-page__skeleton" />
                  </div>
                  {[0, 1].map((person) => (
                    <div
                      className="item-details-page__skeleton-person"
                      key={person}
                    >
                      <span className="item-details-page__skeleton item-details-page__skeleton-label" />
                      <span className="item-details-page__skeleton-person-row">
                        <span className="item-details-page__skeleton item-details-page__skeleton-avatar" />
                        <span className="item-details-page__skeleton item-details-page__skeleton-name" />
                      </span>
                    </div>
                  ))}
                  <div className="spacer-40 space-50" />
                  <span className="item-details-page__skeleton item-details-page__skeleton-label" />
                  <span className="item-details-page__skeleton-price">
                    <span className="item-details-page__skeleton item-details-page__skeleton-ethereum" />
                    <span className="item-details-page__skeleton item-details-page__skeleton-amount" />
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="item-details-page__layout">
              <div className="item-details-page__image-wrap">
                <img
                  className="item-details-page__image"
                  src={item.nftImage}
                  alt={item.title}
                />
              </div>
              <section className="item-details-page__info" aria-label="Item details">
                <div className="item-details-page__title">
                  <h2>{item.title}</h2>
                  <span>#{item.tag}</span>
                </div>
                <div className="item_info_counts">
                  <div className="item_info_count">
                    <i className="fa fa-eye" aria-hidden="true"></i>
                    <span>{item.views}</span>
                  </div>
                  <div className="item_info_count">
                    <i className="fa fa-heart" aria-hidden="true"></i>
                    <span>{item.likes}</span>
                  </div>
                </div>
                <p className="item-details-page__description">
                  {item.description}
                </p>
                <div className="item-details-page__person">
                  <h6>Owner</h6>
                  <Link
                    className="item-details-page__person-link"
                    to={`/author/${item.ownerId}`}
                  >
                    <span className="item-details-page__person-avatar">
                      <img src={item.ownerImage} alt="" />
                      <i className="fa fa-check" aria-hidden="true"></i>
                    </span>
                    <span>{item.ownerName}</span>
                  </Link>
                </div>
                <div className="item-details-page__person">
                  <h6>Creator</h6>
                  <Link
                    className="item-details-page__person-link"
                    to={`/author/${item.creatorId}`}
                  >
                    <span className="item-details-page__person-avatar">
                      <img src={item.creatorImage} alt="" />
                      <i className="fa fa-check" aria-hidden="true"></i>
                    </span>
                    <span>{item.creatorName}</span>
                  </Link>
                </div>
                <div className="spacer-40 space-50"></div>
                <h6 className="item-details-page__price-heading">Price</h6>
                <div className="nft-item-price">
                  <img src={ethereumIcon} alt="" />
                  <span>{item.price}</span>
                </div>
              </section>
            </div>
          )}
        </div>
      </main>
    </>
  )
}

export default ItemDetailsPage
