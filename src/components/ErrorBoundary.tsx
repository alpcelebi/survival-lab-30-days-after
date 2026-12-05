import { Component, type ReactNode } from 'react';

/** Last-resort guard: shows a bilingual recovery message instead of a blank page. */
export class ErrorBoundary extends Component<{ children: ReactNode; message: string; action: string }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(err: unknown) { console.error(err); }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="screen"><main id="main" className="screen__main">
        <p className="notice notice--warn" role="alert">{this.props.message}</p>
        <button type="button" className="btn btn--primary" onClick={() => window.location.reload()}>{this.props.action}</button>
      </main></div>
    );
  }
}
