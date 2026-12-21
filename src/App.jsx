import { createBrowserRouter, Link, RouterProvider, useParams } from 'react-router-dom'
import Header from './Header.jsx'
import HotCollectionsCarousel from './HotCollectionsCarousel.jsx'
import NewItemsCarousel from './NewItemsCarousel.jsx'
import TopSellers from './TopSellers.jsx'
import ExplorePage from './ExplorePage.jsx'
import AuthorPage from './AuthorPage.jsx'
import ItemDetailsPage from './ItemDetailsPage.jsx'

function HomePage() {
  return (
    <>
      <Header />
      <HotCollectionsCarousel />
      <NewItemsCarousel />
      <TopSellers />
    </>
  )
}

function AuthorRoute() {
  const { authorId } = useParams()
  return <AuthorPage authorId={authorId} />
}

function ItemDetailsRoute() {
  const { nftId } = useParams()
  return <ItemDetailsPage nftId={nftId} />
}

function NotFoundPage() {
  return (
    <>
      <Header />
      <main className="item-details-page">
        <div className="container item-details-page__not-found">
          <h1>Page not found ??</h1>
          <p>Sorry, Cant find that pagg.</p>
          <Link to="/">Return to home</Link>
        </div>
      </main>
    </>
  )
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/explore',
    element: <ExplorePage />,
  },
  {
    path: '/author/:authorId',
    element: <AuthorRoute />,
  },
  {
    path: '/item-details/:nftId',
    element: <ItemDetailsRoute />,
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
])

function App() {
  return <RouterProvider router={router} />
}

export default App
