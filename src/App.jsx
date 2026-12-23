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
    title: 'Magic Garden Calculator & Companion | Crop Values, Mutations & Pet Tools',
    description:
      'Free Magic Garden calculator and companion tools! Calculate crop values, compare plant mutations, explore crop information, plan pet food, and discover pet abilities.'
  },
  '/crop-database': {
    title: 'Magic Garden Crop Database | Crop Values & Information',
    description:
      'Explore the Magic Garden crop database. Find crop values, sizes, harvest information, and other useful growing details.'
  },
  '/value-calculator': {
    title: 'Magic Garden Crop Value Calculator | Plant Values & Mutations',
    description:
      'Calculate Magic Garden crop values with plant mutations, size multipliers, and bonuses. Find out exactly how much your crops are worth!'
  },
  '/pet-feeding': {
    title: 'Magic Garden Pet Feeding Calculator | Pet Food Planner',
    description:
      'Plan pet food requirements in Magic Garden. Calculate feeding needs and organize food for your pets.'
  },
  '/pet-abilities': {
    title: 'Magic Garden Pet Abilities | Pet Ability Database',
    description:
      'Explore Magic Garden pet abilities and discover what your pets can do with this handy ability database.'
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
                  Magic Garden
                  <br />
                  <span>Calculator & Companion</span>
                </h1>

                <p className="intro">
                  Your free collection of Magic Garden tools!
                  Calculate crop values, explore mutations,
                  discover pet abilities, and plan what to
                  grow in your garden.
                </p>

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

                <section className="seo-intro">
                  <h2>
                    Free Magic Garden Calculator & Game Tools
                  </h2>

                  <p>
                    Looking for a Magic Garden crop calculator?
                    Use Magic Garden Companion to calculate
                    crop selling prices, compare plant mutations,
                    and discover how crop size and bonuses
                    affect your harvest value.
                  </p>

                  <p>
                    Explore our Magic Garden crop database
                    for plant prices and growing information.
                    Use the pet feeding planner to organize
                    the plants your pets need, and browse
                    the pet abilities database to learn what
                    each pet can do.
                  </p>

                  <p>
                    Whether you're calculating valuable
                    mutations, planning your next harvest,
                    or building the perfect pet team,
                    Magic Garden Companion brings helpful
                    community-built tools together in one place.
                  </p>
                </section>

                <section className="fan-disclaimer">
                  <p>
                    Not an official game tool. I'm just a fan
                    of the game who wanted to build a helpful
                    little crop calculator. Then I guess things
                    got a little out of control. Hope you enjoy!
                  </p>
                </section>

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