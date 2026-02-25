import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { SpeedInsights } from '@vercel/speed-insights/react';
import { Analytics } from "@vercel/analytics/react"
import { ToastProvider } from './components/ui/Toast.jsx';
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ToastProvider>
      <App />
      <SpeedInsights />
      <Analytics />
    </ToastProvider>
  </StrictMode>,

)
