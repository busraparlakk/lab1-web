import React from 'react'
import ThemeToggle from './components/ThemeToggle'
import Header from './components/layout/Header'
import About from './components/layout/About'
import Projects from './components/layout/Projects'
import Contact from './components/layout/Contact'

function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-gray-100 transition-colors font-sans">
      <ThemeToggle />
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
    </div>
  )
}

export default App
