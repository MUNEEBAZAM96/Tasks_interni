import { Card } from '../components/Card'
import './HomeScreen.css'

/**
 * @param {{ onOpenForm: () => void; onOpenListing: () => void }} props
 */
export function HomeScreen({ onOpenForm, onOpenListing }) {
  return (
    <div className="screen home-screen">
      <Card title="React tasks">
        <p className="home-screen__lead">
          Choose a task: the listing dashboard uses Faker data behind a mock API,
          Context, and hooks; the form screen is Task 2.
        </p>
        <div className="home-screen__actions">
          <button
            type="button"
            className="primary-button"
            onClick={onOpenListing}
          >
            Task 1: Listing dashboard
          </button>
          <button
            type="button"
            className="secondary-button"
            onClick={onOpenForm}
          >
            Task 2: Form &amp; validation
          </button>
        </div>
      </Card>
    </div>
  )
}
