import { Suspense } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import BackToTop from './BackToTop'
import ScrollProgress from './ScrollProgress'

export default function SiteLayout() {
  const { pathname } = useLocation()

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <ScrollProgress />
      <Header />
      <main id="main-content">
        <Suspense
          key={pathname}
          fallback={<div className="page-loading" role="status"><span className="loading-dot" />Loading page…</div>}
        >
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
