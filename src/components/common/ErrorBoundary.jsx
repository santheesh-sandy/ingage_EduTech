import { Component } from "react";

// Keeps a rendering error in one section from blanking the whole site.
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Page error:", error, info?.componentStack);
  }

  componentDidUpdate(prevProps) {
    // Navigating to another page clears the error state
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false });
    }
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <section className="page-status-screen" role="alert">
        <div className="container page-status-inner">
          <h1 className="page-status-title">Something went wrong</h1>
          <p className="page-status-text">
            This page failed to load. It may have been updated since you opened it — reloading usually fixes this.
          </p>
          <div className="page-status-actions">
            <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>
              Reload page
            </button>
            <a href="/" className="btn btn-secondary">
              Go to homepage
            </a>
          </div>
        </div>
      </section>
    );
  }
}
