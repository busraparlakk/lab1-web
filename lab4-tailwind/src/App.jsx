import React, { useState } from 'react'
import ThemeToggle from './components/ThemeToggle'
import Header from './components/layout/Header'
import About from './components/layout/About'
import Projects from './components/layout/Projects'
import Contact from './components/layout/Contact'
import UIKit from './components/UIKit'

function App() {
  const [showUIKit, setShowUIKit] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-gray-100 transition-colors font-sans">
      <ThemeToggle />
      
      {/* Basit bir toggle mekanizması - UI Kit ve Portföy arası geçiş için */}
      <button 
        onClick={() => setShowUIKit(!showUIKit)}
        className="fixed bottom-4 right-4 z-50 bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-full shadow-lg font-medium text-sm"
      >
        {showUIKit ? "Portföye Dön" : "UI Kit Göster"}
      </button>

      {showUIKit ? (
        <div className="pt-4">
          <UIKit />
        </div>
      ) : (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <Header />
          <main id="main-content" className="mt-8">
            <About />
            <Projects />
            <Contact />
          </main>
          <footer className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
            <p>&copy; 2026 Ad Soyad. Tüm hakları saklıdır.</p>
          </footer>
        </div>
      )}
    </div>
  )
}

export default App

