import { useState } from 'react'
import { ListingProvider } from './context/ListingProvider'
import { FormScreen } from './screens/FormScreen'
import { HomeScreen } from './screens/HomeScreen'
import { ListingScreen } from './screens/ListingScreen'
import './App.css'

export default function App() {
  const [screen, setScreen] = useState(
    /** @type {'home' | 'listing' | 'form'} */ ('home'),
  )

  return (
    <ListingProvider>
      <div className="app">
        <header className="app__header">
          <h1 className="app__title">React Tasks</h1>
          <p className="app__subtitle">
            Task 1: Faker listing · Task 2: Form validation
          </p>
        </header>

        <main className="app__main">
          {screen === 'home' ? (
            <HomeScreen
              onOpenListing={() => setScreen('listing')}
              onOpenForm={() => setScreen('form')}
            />
          ) : null}
          {screen === 'listing' ? (
            <ListingScreen onBack={() => setScreen('home')} />
          ) : null}
          {screen === 'form' ? (
            <FormScreen onBack={() => setScreen('home')} />
          ) : null}
        </main>
      </div>
    </ListingProvider>
  )
}
