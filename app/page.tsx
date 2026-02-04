import FlappyBird from "./components/FlappyBird";

export default function Home() {
  // Generate multiple flappy birds
  const birds = Array.from({ length: 5 }).map((_, i) => ({
    top: Math.random() * 70 + 10,
    duration: Math.random() * 10 + 10,
    delay: Math.random() * 5,
    size: Math.random() * 40 + 40,
  }));

    return (
    <>
      {/* Background animations */}
      {birds.map((b, i) => (
        <FlappyBird key={i} {...b} />
      ))}

      <div className="flex flex-col items-center justify-center text-center gap-10 p-10 relative z-10">
        {/* Welcome */}
        <h2 className="text-5xl retro-text font-bold">Welcome, Visitor 👾</h2>
        <p className="max-w-xl text-lg">
          Welcome to my personal Website! Built with Next.js using tailwind css, TypeScript. 
        </p>

        {/* Boxes container */}
        <div className="flex flex-wrap gap-6 max-w-5xl w-full justify-center">
          <div className="retro-box p-6 w-full sm:w-1/2 lg:w-1/3">
            <h3 className="text-3xl font-bold mb-3">About Me 🫠</h3>
            <p>I am an aspiring game developer passionate about creating fun and engaging experiences...</p>
            <p className="mt-2">I enjoy experimenting...😊</p>
          </div>

          <div className="retro-box p-6 w-full sm:w-1/2 lg:w-1/3">
            <h3 className="text-3xl font-bold mb-3">Skills🥷</h3>
            <ul className="list-disc list-inside text-left">
              <li>JavaScript</li>
              <li>C, C#, C++</li>
              <li>CSS / Styling</li>
              <li>Basic Game Development (HTML5 Canvas, Phaser)</li>
              <li>Pixel Art</li>
            </ul>
          </div>

          <div className="retro-box p-6 w-full sm:w-1/2 lg:w-1/3">
            <h3 className="text-3xl font-bold mb-3">Projects📽️</h3>
            <ul className="list-disc list-inside text-left">
              <li>Flappy Bird Clone – HTML + CSS + JS</li>
              <li>Pac-Man Inspired Game – JS + CSS Animations</li>
              <li>Pixel Art Gallery – personal projects</li>
              <li>Store Inventory System - Java </li>
            </ul>
          </div>

          <div className="retro-box p-6 w-full sm:w-1/2 lg:w-1/3">
            <h3 className="text-3xl font-bold mb-3">Fun Stats & Hobbies🎉</h3>
            <p>🕹️ Hours spent gaming: 1000+</p>
            <p>🎨 Pixel Art and Blender Animations</p>
            <p>💻 Game Development: Always experimenting and learning</p>
          </div>
        </div>
      </div>
    </>
  );
  }

