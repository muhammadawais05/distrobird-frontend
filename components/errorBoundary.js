import { Component } from "react";

import Image from "./image";
import Main from "./css/main";
import EmptyState from "./css/empty-states";
import logoLgImage from "../public/images/logo-lg.svg";
import ErrorBoundaryStyles from "./css/error-boundary";
import error500Image from "../public/images/error-500.svg";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    // Define a state variable to track whether is an error or not
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI.
    return { hasError: process.env.NODE_ENV !== "development" };
  }

  componentDidCatch(error, info) {
    console.log(error);
    console.log(info);
    // TODO .. add a service
    //logComponentStackToMyService(info.componentStack);
  }

  render() {
    // Check if the error is thrown
    if (this.state.hasError) {
      // You can render any custom fallback UI
      return (
        <>
          <header className="error-page-nav-bar">
            <a href="/" className="company-branding">
              <Image alt="company-logo" src={logoLgImage} />
            </a>
          </header>
          <main className="container error-page">
            <section className="illustration-wrapper">
              <Image
                src={error500Image}
                className="empty-state-illustration"
                alt="illustration of a man opening curtain covering a brick wall"
              />
              <h3 className="empty-state-header">Oops, something went wrong</h3>
              <p className="empty-state-text">
                It's not you, it's us. You can refresh this page or
                <a href="">contact us</a> if this issue persists
              </p>
              <button type="button" className="button is-link">
                Return to Dashboard
              </button>
            </section>
          </main>
          <style jsx>{Main}</style>
          <style jsx>{EmptyState}</style>
          <style jsx>{ErrorBoundaryStyles}</style>
        </>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
