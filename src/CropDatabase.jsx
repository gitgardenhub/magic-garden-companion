import { useEffect } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
  useNavigate
} from 'react-router-dom'

import './App.css'
import CropDatabase from './CropDatabase'
import CropCalculator from './CropCalculator'
import PetFeedingPlanner from './PetFeedingPlanner'
import PetAbilities from './PetAbilities'

const pageInfo = {
  '/': {
    title: 'Magic Garden Companion | Game Tools & Guides',
    description:
      'Magic Garden Companion features a crop database, value calculator, pet feeding planner, and pet abilities guide.'
  },
  '/crop-database': {
    title: 'Magic Garden Crop Database | Crop Values & Information',
    description:
      'Explore crop values, seed prices, harvest types, and growing information in the Magic Garden crop database.'
  },
  '/value-calculator': {
    title: 'Magic Garden Value Calculator | Calculate Crop Values',
    description:
      'Calculate Magic Garden crop values and compare potential harvest profits.'
  },
  '/pet-feeding': {
    title: 'Magic Garden Pet Feeding Calculator | Pet Food Planner',
    description:
      'Explore pet food requirements and plan feeding needs for your Magic Garden pets.'
  },
  '/pet-abilities': {
    title: 'Magic Garden Pet Abilities | Pet Ability Database',
    description:
      'Explore Magic Garden pet abilities and discover what your pets can do.'
  }
}

function AppContent() {
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const info = pageInfo[location.pathname] || pageInfo['/']

    document.title = info.title

    let description = document.querySelector(
      'meta[name="description"]'
    )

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
        <div
          className="logo"
          onClick={() => navigate('/')}
          style={{ cursor: 'pointer' }}
        >
          🌸 Magic Garden Companion
        </div>

        <button
          className="home-button"
          onClick={() => navigate('/')}
        >
          🏡 Home
        </button>
      </header>

      <Routes>
        <Route
          path="/"
          element={
            <main>
              <section className="hero">
                <h1>
                  Grow Something
                  <br />
                  <span>Wonderful.</span>
                </h1>

                <div className="hero-buttons">
                  <Link
                    to="/crop-database"
                    className="primary-button"
                  >
                    🌱 Crop Database
                  </Link>

                  <Link
                    to="/value-calculator"
                    className="primary-button"
                  >
                    💰 Value Calculator
                  </Link>

                  <Link
                    to="/pet-feeding"
                    className="primary-button"
                  >
                    🐾 Pet Food
                  </Link>

                  <Link
                    to="/pet-abilities"
                    className="primary-button"
                  >
                    ✨ Pet Abilities
                  </Link>
                </div>
              </section>
            </main>
          }
        />

        <Route
          path="/crop-database"
          element={<CropDatabase />}
        />

        <Route
          path="/value-calculator"
          element={<CropCalculator />}
        />

        <Route
          path="/pet-feeding"
          element={<PetFeedingPlanner />}
        />

        <Route
          path="/pet-abilities"
          element={<PetAbilities />}
        />

        <Route
          path="*"
          element={<NavigateHome />}
        />
      </Routes>

      <footer>Made with a little bit of magic ✨</footer>
    </div>
  )
}

function NavigateHome() {
  const navigate = useNavigate()

  useEffect(() => {
    navigate('/', { replace: true })
  }, [navigate])

  return null
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App