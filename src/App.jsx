import Header from './Header.jsx'
import HotCollectionsCarousel from './HotCollectionsCarousel.jsx'
import NewItemsCarousel from './NewItemsCarousel.jsx'
import TopSellers from './TopSellers.jsx'
import ExplorePage from './ExplorePage.jsx'

function App() {
  if (window.location.pathname.replace(/\/+$/, '') === '/explore') {
     console.log('Rendering ExplorePage') 
    return <ExplorePage />
  }

  return (
    <>
      <Header />
      <HotCollectionsCarousel />
      <NewItemsCarousel />
      <TopSellers />
    </>
  )
}

export default App
