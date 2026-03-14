import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { Toaster } from 'react-hot-toast'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    <Toaster 
      position="top-right"
      toastOptions={{
        style: {
          background: '#1A1A24',
          color: '#F0F0FF',
          border: '1px solid #2A2A3A',
          backdropFilter: 'blur(10px)'
        }
      }}
    />
  </React.StrictMode>,
)
