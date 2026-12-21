import Header from './Header.jsx'
import HotCollectionsCarousel from './HotCollectionsCarousel.jsx'
import NewItemsCarousel from './NewItemsCarousel.jsx'
import TopSellers from './TopSellers.jsx'
import ExplorePage from './ExplorePage.jsx'
import AuthorPage from './AuthorPage.jsx'

function App() {
  const path = window.location.pathname.replace(/\/+$/, '')
  const authorMatch = path.match(/^\/author\/(\d+)$/)

  if (authorMatch) {
    return <AuthorPage authorId={authorMatch[1]} />
  }

  if (path === '/explore') {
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
