import { Link } from 'react-router-dom'
import backgroundImage from '../static/media/bg-shape-1.ba54a8e086d0e99d912d.jpg'
import nftImage from '../static/media/nft.c82a8c50b34e0c3cbdda.png'
import './Hero.css'

function Hero() {
  return (
    <section
      className="home-hero" id="section-hero"
    >
      <div className="container">
        <div className="home-hero__layout">
          <div className="home-hero__content">
            <p className="home-hero__eyebrow">Digital collectibles</p>
            <h1>Find art that belongs in your collection.</h1>
            <p className="home-hero__description">
              Discover imaginative NFTs from independent creators and explore
              pieces made to stand out.
            </p>
            <Link className="home-hero__button" to="/explore">
              Explore NFTs
            </Link>
          </div>
          <div className="home-hero__artwork">
            <img src={nftImage} alt="Illustration of a connected NFT marketplace" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero;