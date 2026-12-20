import type { ReactNode } from 'react';
import ArtDecoBackground from '../components/ArtDecoBackground';
function ColoredPanel() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: -1,
        width: "100vw",
        height: "100vh",
        background: "linear-gradient(135deg,rgb(22, 22, 23) 0%, #35353f 100%)",
      }}
    />
  );
}

export const metadata = { title: 'Tocar | Andrew Wurster', description: 'An interactive instrument and creative playground.' };

export default function TocarLayout({ children }: { children: ReactNode }) {
  return <><ColoredPanel /><ArtDecoBackground /><div className="tocar-stage" style={{ position: 'relative', zIndex: 1 }}>{children}</div></>;
}
