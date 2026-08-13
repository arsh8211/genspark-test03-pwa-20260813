import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import PwaUpdateNotifier from './PwaUpdateNotifier.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <PwaUpdateNotifier />
  </StrictMode>,
)
