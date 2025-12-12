import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { BrowserRouter } from 'react-router-dom'
import { ClerkProvider } from '@clerk/clerk-react'
import StoreContextProvider from './pages/Context/StoreContext'

// Get Clerk publishable key from environment variables
const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

// Error component for missing key
const ErrorMessage = () => (
  <div style={{ 
    display: 'flex', 
    flexDirection: 'column', 
    alignItems: 'center', 
    justifyContent: 'center', 
    height: '100vh',
    fontFamily: 'Arial, sans-serif',
    padding: '20px',
    textAlign: 'center'
  }}>
    <h1 style={{ color: '#FF4C24', marginBottom: '20px' }}>⚠️ Configuration Error</h1>
    <p style={{ fontSize: '18px', marginBottom: '10px' }}>Missing Clerk Publishable Key</p>
    <p style={{ fontSize: '14px', color: '#666' }}>
      Please set <code style={{ background: '#f0f0f0', padding: '2px 6px', borderRadius: '3px' }}>VITE_CLERK_PUBLISHABLE_KEY</code> in your Vercel environment variables.
    </p>
    <p style={{ fontSize: '12px', color: '#999', marginTop: '20px' }}>
      Go to: Vercel Dashboard → Your Project → Settings → Environment Variables
    </p>
  </div>
)

if (!PUBLISHABLE_KEY) {
  ReactDOM.createRoot(document.getElementById('root')).render(<ErrorMessage />)
} else {
  ReactDOM.createRoot(document.getElementById('root')).render(
    <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
      <BrowserRouter>
        <StoreContextProvider>
          <App />
        </StoreContextProvider>
      </BrowserRouter>
    </ClerkProvider>,
  )
}
