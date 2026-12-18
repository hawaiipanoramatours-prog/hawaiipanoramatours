// trigger rebuild
import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './global.css'
import App from './App'
import Home from './pages/Home'
import { About } from './pages/About'
import { Contact } from './pages/Contact'
import { Services } from './pages/Services'
import Booking from './pages/Booking'

// ✨ Neu importieren:
import Impressum from './pages/Impressum'
import Datenschutz from './pages/Datenschutz'
import { captureAttribution } from './lib/attribution'

// Remember the ad click / campaign the visitor arrived with (sent with the contact form).
try {
  captureAttribution()
} catch {
  /* never block the site */
}

import { pathFor, isPreview } from './lib/markets'
import Guides from './pages/Guides'

const pages = {
  home: <Home />, services: <Services />, contact: <Contact />, about: <About />,
  book: <Booking />, impressum: <Impressum />, datenschutz: <Datenschutz />,
  guides: <Guides />, pace: <Guides pace />,
}
const routes = Object.entries(pages).flatMap(([page, element]) => {
  const paths = new Set(['en', 'es', 'de'].map(lang => pathFor(page, lang)))
  if (isPreview(window.location.hostname)) paths.add('/de' + pathFor(page, 'de'))
  return [...paths].map(path => ({ path, element, handle: { page } }))
})
const router = createBrowserRouter([{ path: '/', element: <App />, children: routes }])

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)
