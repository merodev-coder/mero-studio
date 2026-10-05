/** Batmobile: Gotham City Pursuit, served from /games/batmobile.html inside a window. */
export default function BatmobileApp() {
  return (
    <iframe
      src="/games/batmobile.html"
      title="Batmobile: Gotham City Pursuit"
      allow="fullscreen"
      sandbox="allow-scripts allow-same-origin"
      className="h-full w-full border-0 bg-black"
    />
  );
}
