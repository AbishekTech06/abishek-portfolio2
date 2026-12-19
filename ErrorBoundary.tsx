import { Component, type ErrorInfo, type ReactNode } from "react";

type State = { failed: boolean };

export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { failed: false };
  static getDerivedStateFromError(): State {
    return { failed: true };
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Portfolio render error:", error, info.componentStack);
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="grid min-h-screen place-items-center bg-bg px-6 text-center text-fg">
        <div className="glass max-w-md rounded-3xl p-8">
          <h1 className="font-display text-2xl font-semibold">Something went wrong</h1>
          <p className="mt-3 text-muted">The page hit an unexpected error. Please reload, or reach me directly.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              onClick={() => window.location.reload()}
              className="rounded-full bg-accent-strong px-5 py-2.5 text-sm font-medium text-on-accent"
            >
              Reload page
            </button>
            <a href="mailto:abishek.k.officl@gmail.com" className="rounded-full border border-line px-5 py-2.5 text-sm">
              Email Abishek
            </a>
          </div>
        </div>
      </main>
    );
  }
}
