import React from "react";
export class ErrorBoundary extends React.Component<{children: React.ReactNode}, {hasError: boolean}> {
  constructor(props: any) { super(props); this.state = { hasError: false }; document.getElementById("root")?.setAttribute("data-app-mounted", "true"); }
  static getDerivedStateFromError() { return { hasError: true }; }
  render() { return this.state.hasError ? <div className="p-4">Something went wrong</div> : this.props.children; }
}
