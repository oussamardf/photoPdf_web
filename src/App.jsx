import Hero from './components/Hero'
import Features from './components/Features'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="landing">
      <header className="site-header">
        <a href="/" className="site-header__logo" aria-label="ProScan home">
          ProScan
        </a>
        <a href="#download" className="site-header__cta">
          Get the app
        </a>
      </header>

      <main>
        <div id="download">
          <Hero />
        </div>
        <Features />
      </main>

      <Footer />
    </div>
  )
}

export default App
