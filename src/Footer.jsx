import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer-light">
      <div className="footer-light__main">
        <div className="container">
          <div className="footer-light__grid">
            <section
              className="footer-light__column"
              aria-labelledby="footer-discover"
            >
              <h2 id="footer-discover">Discover</h2>
              <ul>
                <li><Link to="/explore">Explore NFTs</Link></li>
                <li><Link to="/#section-collections">Popular collections</Link></li>
                <li><Link to="/#section-items">Recently added</Link></li>
                <li><Link to="/">Creator spotlights</Link></li>
              </ul>
            </section>

            <section
              className="footer-light__column"
              aria-labelledby="footer-collecting"
            >
              <h2 id="footer-collecting">Collecting</h2>
              <ul>
                <li><Link to="/explore">Digital artwork</Link></li>
                <li><Link to="/explore">Unique editions</Link></li>
                <li><Link to="/explore">Featured pieces</Link></li>
                <li><Link to="/explore">Browse all items</Link></li>
              </ul>
            </section>

            <section
              className="footer-light__column"
              aria-labelledby="footer-community"
            >
              <h2 id="footer-community">Our community</h2>
              <p>
                Meet artists, discover fresh work, and find your next favorite
                piece.
              </p>
              <Link className="footer-light__text-link" to="/explore">
                Visit the marketplace
              </Link>
            </section>

            <section
              className="footer-light__column footer-light__updates"
              aria-labelledby="footer-updates"
            >
              <h2 id="footer-updates">Keep exploring</h2>
              <p>
                New ideas and digital creations are waiting to be discovered.
              </p>
              <Link className="footer-light__button" to="/explore">
                Browse collections
              </Link>
            </section>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
