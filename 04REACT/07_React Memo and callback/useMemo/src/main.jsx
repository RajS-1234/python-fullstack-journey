import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Call from './Call.jsx'


createRoot(document.getElementById('root')).render(
  <>
    <Call/>
  </>,
)
