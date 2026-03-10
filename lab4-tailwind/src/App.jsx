import React from 'react'
import ThemeToggle from './components/ThemeToggle'

function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-gray-100 transition-colors">
      <ThemeToggle />
      <div className="p-8">
        <h1 className="text-3xl font-bold mb-4">Portföy / Uygulama Alanı</h1>
        <p>Aşağıda laboratuvar componentlerini ve sayfayı inşa edeceğiz.</p>
      </div>
    </div>
  )
}

export default App
