import './Category.css'

export default function Category() {
    return (
        <div className="section category" id="section-category">
            <div className="container">
                <div className="text-center">
                    <h2>Browse by category</h2>
                    <div className="small-border bg-color-2"></div>
                </div>
                <div className="category__grid">
                    <div className="category__item">
                        <a className="icon-box style-2 category__card" href="/explore">
                            <i className="fa fa-image" aria-hidden="true"></i>
                            <span>Art</span>
                        </a>
                    </div>
                    <div className="category__item">
                        <a className="icon-box style-2 category__card" href="/explore">
                            <i className="fa fa-music" aria-hidden="true"></i>
                            <span>Music</span>
                        </a>
                    </div>
                    <div className="category__item">
                        <a className="icon-box style-2 category__card" href="/explore">
                            <i className="fa fa-search" aria-hidden="true"></i>
                            <span>Domain Names</span>
                        </a>
                    </div>
                    <div className="category__item" >
                        <a className="icon-box style-2 category__card" href="/explore">
                            <i className="fa fa-globe" aria-hidden="true"></i>
                            <span>Virtual Worlds</span>
                        </a>
                    </div>
                    <div className="category__item">
                        <a className="icon-box style-2 category__card" href="/explore">
                            <i className="fa fa-address-card" aria-hidden="true"></i>
                            <span>Trading Cards</span>
                        </a>
                    </div>
                    <div className="category__item">
                        <a className="icon-box style-2 category__card" href="/explore">
                            <i className="fa fa-th" aria-hidden="true"></i>
                            <span>Collectibles</span>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    )
}