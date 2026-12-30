import { useEffect } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  NavLink,
  Navigate,
  useLocation,
} from 'react-router-dom'

import './App.css'
import CropDatabase from './CropDatabase'
import CropCalculator from './CropCalculator'
import PetFeedingPlanner from './PetFeedingPlanner'
import PetAbilities from './PetAbilities'
import {
  ArrowRightIcon,
  CoinsIcon,
  GoldenStarCluster,
  PawIcon,
  SparkleIcon,
  SproutIcon,
  WandIcon,
} from './Icons'

const pageInfo = {
  '/': {
    title: 'Magic Garden Companion | Crop Calculator & Pet Tools',
    description:
      'Unofficial Magic Garden companion tools: crop value calculator, crop database, pet food planner, and pet abilities.',
  },
  '/crop-database': {
    title: 'Crop Database | Magic Garden Companion',
    description:
      'Compare Magic Garden seed prices, base sell values, growth times, harvest types, and pet diets.',
  },
  '/value-calculator': {
    title: 'Crop Value Calculator | Magic Garden Companion',
    description:
      'Calculate Magic Garden crop selling prices using size multipliers, mutations, and friend boost.',
  },
  '/pet-feeding': {
    title: 'Pet Food Planner | Magic Garden Companion',
    description:
      'Track which crops to grow for your Magic Garden pets and look up which pets eat any crop.',
  },
  '/pet-abilities': {
    title: 'Pet Abilities | Magic Garden Companion',
    description:
      'Browse Magic Garden pet abilities by pet or by ability.',
  },
}

const toolCards = [
  {
    to: '/value-calculator',
    title: 'Value Calculator',
    subtitle: 'Size, mutations & friend boost',
    accent: 'accent-gold',
    icon: CoinsIcon,
  },
  {
    to: '/crop-database',
    title: 'Crop Database',
    subtitle: 'Prices, growth times & pet diets',
    accent: 'accent-sage',
    icon: SproutIcon,
  },
  {
    to: '/pet-feeding',
    title: 'Pet Food',
    subtitle: 'Plan crops for your active pets',
    accent: 'accent-rose',
    icon: PawIcon,
  },
  {
    to: '/pet-abilities',
    title: 'Pet Abilities',
    subtitle: 'Browse abilities by pet or skill',
    accent: 'accent-violet',
    icon: WandIcon,
  },
]

function AppContent() {
  const location = useLocation()

  useEffect(() => {
    const info = pageInfo[location.pathname] || pageInfo['/']
    document.title = info.title

    let description = document.querySelector('meta[name="description"]')
    if (!description) {
      description = document.createElement('meta')
      description.name = 'description'
      document.head.appendChild(description)
    }
    description.content = info.description
  }, [location.pathname])

  return (
    <div className="app">
      <header className="header">
        <Link to="/" className="logo">
          <span className="logo-mark">
            <SparkleIcon size={18} />
          </span>
          <span>Magic Garden Companion</span>
        </Link>

        <nav className="top-nav" aria-label="Main navigation">
          <NavLink to="/value-calculator">Calculator</NavLink>
          <NavLink to="/crop-database">Crops</NavLink>
          <NavLink to="/pet-feeding">Pet Food</NavLink>
          <NavLink to="/pet-abilities">Abilities</NavLink>
        </nav>
      </header>

      <Routes>
        <Route
          path="/"
          element={
            <main>
              <section className="hero">
  <GoldenStarCluster size="lg" className="hero-stars" />
  <h1>
    Magic Garden
    <br />
    <span>Calculator &amp; Companion</span>
  </h1>

                <div className="tool-grid">
                  {toolCards.map((card) => {
                    const Icon = card.icon
                    return (
                      <Link
                        key={card.to}
                        to={card.to}
                        className={`tool-card ${card.accent}`}
                      >
                        <div className="tool-icon">
                          <Icon size={24} />
                        </div>
                        <div className="tool-copy">
                          <h2>{card.title}</h2>
                          <p>{card.subtitle}</p>
                        </div>
                        <span className="tool-arrow">
                          <ArrowRightIcon size={18} />
                        </span>
                      </Link>
                    )
                  })}
                </div>

                <section className="fan-disclaimer">
                  <p>
                    Not an official game tool. I&apos;m just a fan of the game
                    who wanted to build a helpful little crop calculator. Then I
                    guess things got a little out of control. Hope you enjoy!
                  </p>
                </section>

                <details className="info-details">
                  <summary>About these tools</summary>
                  <p>
                    Magic Garden Companion includes a crop value calculator,
                    searchable crop database, pet food planner, and pet ability
                    lookup based on Magic Garden Wiki data.
                  </p>
                </details>
              </section>
            </main>
          }
        />

        <Route path="/crop-database" element={<CropDatabase />} />
        <Route path="/value-calculator" element={<CropCalculator />} />
        <Route path="/pet-feeding" element={<PetFeedingPlanner />} />
        <Route path="/pet-abilities" element={<PetAbilities />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <footer>
        Unofficial fan companion · Made with a little bit of magic
      </footer>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App