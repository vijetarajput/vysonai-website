import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { takeBookingToken } from './lib/bookingLink'

takeBookingToken()

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Built pages already contain their HTML; the dev server and the 404 page start empty.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
