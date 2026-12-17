import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './fonts.css'
import './index.css'
import App from './App'

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)

// Nur in der eigenständigen Webapp (GitHub Pages): offline nutzbar machen
// (Service Worker speichert die App; persist() bittet den Browser, die Lerndaten nicht wegzuräumen)
if (import.meta.env.MODE === 'pages' && 'serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {})
    navigator.storage?.persist?.().catch(() => {})
  })
}
