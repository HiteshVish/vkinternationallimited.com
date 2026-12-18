export function PageFade({ children }: { children: React.ReactNode }) {
  return <div id="content" className="page-enter">{children}</div>;
}
