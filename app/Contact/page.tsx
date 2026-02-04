export default function Contact() {
  return (
    <div className="p-10 max-w-2xl mx-auto">
      <h1 className="text-3xl retro-text font-bold mb-6">Contact</h1>

      <div className="retro-box p-6 space-y-3 text-center">
        <p>📧 Email: anbhaw@addu.edu.ph</p>
        <p>🐦 Twitter: @AndrewNathanHaw</p>
        <p>💾 GitHub: github.com/alvioladagreat</p>

        {/* Pac-Man */}
        <div className="pacman-wrapper justify-center">
          <div className="pacman"></div>
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>
        </div>

        <p className="text-sm opacity-70 mt-2">
          Please use these contact details to reach me👾
        </p>
      </div>
    </div>
  );
}

