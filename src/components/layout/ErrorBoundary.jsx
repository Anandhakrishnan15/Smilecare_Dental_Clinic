import { Component } from 'react'
import { Link } from 'react-router-dom'

export default class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    console.error('Application rendering error:', error, info)
  }

  retry = () => this.setState({ hasError: false })

  render() {
    if (!this.state.hasError) return this.props.children

    return (
      <main className="error-screen">
        <span className="eyebrow">A small pause</span>
        <h1>We’re having a little trouble.</h1>
        <p>Something did not load as expected. Please try again or return to the homepage.</p>
        <div className="error-screen__actions">
          <button className="button button--primary" onClick={this.retry}>Try again</button>
          <Link className="button button--outline" to="/">Back to home</Link>
        </div>
      </main>
    )
  }
}
