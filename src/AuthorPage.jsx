import { useEffect, useState } from 'react'
import Header from './Header.jsx'
import { authorsApi } from './api.js'
import NFTItemsCarousel from './NFTItemsCarousel.jsx'
import './AuthorPage.css'

const ADDRESS_PREVIEW_LENGTH = 20

function AuthorPage({ authorId }) {
  const [author, setAuthor] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [isFollowing, setIsFollowing] = useState(false)
  const [copyMessage, setCopyMessage] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    authorsApi
      .get('', {
        signal: controller.signal,
        params: { author: authorId },
      })
      .then(({ data }) => {
        const authorProfile = Array.isArray(data) ? data[0] : data?.value ?? data
        if (!authorProfile || !Array.isArray(authorProfile.nftCollection)) {
          throw new Error('Author response did not contain a profile and collection.')
        }
        setAuthor(authorProfile)
        setIsFollowing(false)
        setLoading(false)
      })
      .catch((requestError) => {
        if (!controller.signal.aborted) {
          setError(requestError.message || 'Author profile could not be loaded.')
          setLoading(false)
        }
      })

    return () => controller.abort()
  }, [authorId])

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(author.address)
      setCopyMessage('Address copied.')
    } catch (copyError) {
      setCopyMessage(copyError.message || 'Could not copy address.')
    }
  }

  const collectionItems =
    author?.nftCollection.map((item) => ({
      ...item,
      authorId: author.authorId,
      authorName: author.authorName,
      authorImage: author.authorImage,
    })) ?? []
  const displayedFollowers =
    Number(author?.followers ?? 0) + (isFollowing ? 1 : 0)
  const addressPreview =
    author?.address.length > ADDRESS_PREVIEW_LENGTH
      ? `${author.address.slice(0, ADDRESS_PREVIEW_LENGTH)}...`
      : author?.address

  return (
    <>
      <Header />
      <main className="author-page">
        <div className="author-page__hero" aria-hidden="true" />
        <section className="author-page__content" aria-label="Author profile">
          <div className="container">
            {error ? (
              <p className="author-page__message" role="alert">
                {error}
              </p>
            ) : loading ? (
              <div
                className="author-page__loading"
                role="status"
                aria-label="Loading author profile"
              >
                <span className="author-page__visually-hidden">
                  Loading author profile and collections...
                </span>
                <div className="author-page__profile" aria-hidden="true">
                  <div className="author-page__identity">
                    <span className="author-page__skeleton author-page__skeleton-avatar" />
                    <div className="author-page__skeleton-details">
                      <span className="author-page__skeleton author-page__skeleton-name" />
                      <span className="author-page__skeleton author-page__skeleton-tag" />
                      <span className="author-page__skeleton author-page__skeleton-address" />
                    </div>
                  </div>
                  <div className="author-page__skeleton-follow">
                    <span className="author-page__skeleton author-page__skeleton-followers" />
                    <span className="author-page__skeleton author-page__skeleton-button" />
                  </div>
                </div>
                <div className="author-page__skeleton-grid" aria-hidden="true">
                  {Array.from({ length: 8 }, (_, index) => (
                    <div
                      className="nft__item author-page__skeleton-card"
                      key={index}
                    >
                      <span className="author-page__skeleton author-page__skeleton-artwork" />
                      <div className="author-page__skeleton-card-details">
                        <span className="author-page__skeleton author-page__skeleton-title" />
                        <span className="author-page__skeleton author-page__skeleton-price" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <>
                <div className="author-page__profile">
                  <div className="author-page__identity">
                    <div className="author-page__avatar-wrap">
                      <img
                        className="author-page__avatar"
                        src={author.authorImage}
                        alt={`${author.authorName}'s profile`}
                      />
                      <span className="author-page__verified" aria-label="Verified author">
                        <i className="fa fa-check" aria-hidden="true"></i>
                      </span>
                    </div>
                    <div className="author-page__details">
                      <h1>{author.authorName}</h1>
                      <p className="author-page__tag">@{author.tag}</p>
                      <div className="author-page__address">
                        <span title={author.address}>{addressPreview}</span>
                        <button
                          className="author-page__copy"
                          type="button"
                          onClick={copyAddress}
                          aria-label="Copy address"
                        >
                          Copy
                        </button>
                      </div>
                      {copyMessage && (
                        <span className="author-page__copy-message toast-message" role="status">
                          {copyMessage}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="author-page__follow">
                    <span>
                      {displayedFollowers.toLocaleString()} followers
                    </span>
                    <button
                      className="author-page__follow-button"
                      type="button"
                      aria-pressed={isFollowing}
                      onClick={() => setIsFollowing((following) => !following)}
                    >
                      {isFollowing ? 'Unfollow' : 'Follow'}
                    </button>
                  </div>
                </div>

                {collectionItems.length ? (
                  <NFTItemsCarousel
                    items={collectionItems}
                    onError={setError}
                    layout="grid"
                  />
                ) : (
                  <p className="author-page__message" role="status">
                    This author has no collections yet.
                  </p>
                )}
              </>
            )}
          </div>
        </section>
      </main>
    </>
  )
}

export default AuthorPage
