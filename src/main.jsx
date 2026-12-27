import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import { loadRemoteData } from './data/remote'

// Content and products come from the backend (shared with the online store and its admin panel).
// The app is imported after the data is in place, so every page reads the admin's content.
await loadRemoteData()
const [{ default: App }, { StoreProvider }] = await Promise.all([import('./App.jsx'), import('./store/StoreContext')])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <StoreProvider>
        <App />
      </StoreProvider>
    </BrowserRouter>
  </StrictMode>,
)
