import React from "react";
export function RouteErrorBoundary({ children, sectionName }: { children: React.ReactNode; sectionName?: string }) {
  return <>{children}</>;
}
