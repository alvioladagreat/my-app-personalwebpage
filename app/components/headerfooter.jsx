import Link from "next/link";

export default function HeaderFooter({ type }) {
  if (type === "header") {
    return (
      <header className="retro-box m-4 p-4 flex justify-between items-center">
        <h1 className="text-xl retro-text">ANDREW_NATHAN_HAW.exe</h1>

        <nav className="space-x-4">
          <Link href="/" className="retro-button">Home</Link>
          <Link href="/About" className="retro-button">About</Link>
          <Link href="/Contact" className="retro-button">Contact</Link>
        </nav>
      </header>
    );
  }

  return (
    <footer className="retro-box m-4 p-3 text-center text-sm">
      © {new Date().getFullYear()} My Personal Website — Built with Innovation 💾
    </footer>
  );
}
