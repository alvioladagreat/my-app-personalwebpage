"use client";

import { useState, useEffect, useRef } from "react";

export default function About() {
  // Reaction game state
  const [reactionTime, setReactionTime] = useState<number | null>(null);
  const [lastSpawnTime, setLastSpawnTime] = useState<number>(0);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const gameAreaRef = useRef<HTMLDivElement>(null);

  // Spawn square after random delay
  const spawnSquare = () => {
    if (!gameAreaRef.current) return;

    const delay = Math.random() * 1000 + 500; // 500–1500ms
    setIsVisible(false);

    setTimeout(() => {
      if (!gameAreaRef.current) return;

      const { clientWidth, clientHeight } = gameAreaRef.current;

      const newTop = Math.random() * (clientHeight - 50);
      const newLeft = Math.random() * (clientWidth - 50);

      setPosition({ top: newTop, left: newLeft });
      setLastSpawnTime(Date.now());
      setIsVisible(true);
    }, delay);
  };

  // First round auto-start
  useEffect(() => {
    spawnSquare();
  }, []);

  // Handle square click
  const handleSquareClick = () => {
    if (!isVisible) return;

    const now = Date.now();
    setReactionTime(now - lastSpawnTime);
    setIsVisible(false);
  };

  return (
    <div className="p-10 max-w-6xl mx-auto">
      <h1 className="text-3xl retro-text font-bold mb-6 text-center">
        About Me
      </h1>

      {/* Info Boxes */}
      <div className="flex flex-wrap gap-6 justify-center mb-10">
        <div className="retro-box p-6 w-full sm:w-1/2 lg:w-1/3 space-y-4">
          <h2 className="text-2xl font-semibold mb-2">👋 Introduction</h2>
          <p>
            Hello! My name is Andrew Nathan Haw and I am an aspiring game
            developer blending nostalgia with modern web tech. My journey
            started with pixel art and has grown into building interactive
            browser games using React and Next.js.
          </p>
        </div>

        <div className="retro-box p-6 w-full sm:w-1/2 lg:w-1/3 space-y-4">
          <h2 className="text-2xl font-semibold mb-2">🛠 Technical Skills</h2>
          <ul className="list-disc list-inside">
            <li>JavaScript & TypeScript</li>
            <li>React / Next.js</li>
            <li>Tailwind CSS</li>
            <li>HTML5</li>
            <li>Pixel art & animation</li>
          </ul>
        </div>

        <div className="retro-box p-6 w-full sm:w-1/2 lg:w-1/3 space-y-4">
          <h2 className="text-2xl font-semibold mb-2">🎮 Passion Projects</h2>
          <ul className="list-disc list-inside">
            <li>Pac-Man inspired maze game</li>
            <li>Pixel art sprite gallery</li>
            <li>Flappy Bird-style browser game</li>
          </ul>
        </div>

        <div className="retro-box p-6 w-full sm:w-1/2 lg:w-1/3 space-y-4">
          <h2 className="text-2xl font-semibold mb-2">🎯 Goals & Aspirations</h2>
          <p>
            My goal is to create engaging gameplay experiences using engines
            like Unreal Engine 5 and Unity, and eventually build my own
            game engine.
          </p>
        </div>

        <div className="retro-box p-6 w-full sm:w-1/2 lg:w-1/3 space-y-4">
          <h2 className="text-2xl font-semibold mb-2">🎨 Creative Approach</h2>
          <p>
            I believe pixel art and simple mechanics can evoke powerful
            emotions. Minimalism, color palettes, and sound design are core
            to my work.
          </p>
        </div>

        <div className="retro-box p-6 w-full sm:w-1/2 lg:w-1/3 space-y-4">
          <h2 className="text-2xl font-semibold mb-2">🌐 Connect With Me</h2>
          <p>
            Feel free to reach out on social media or check my GitHub for
            ongoing projects.
          </p>
        </div>
      </div>

      {/* Reaction Game */}
      <div className="retro-box p-6 max-w-xl mx-auto text-center">
        <span className="inline-block mb-2 px-3 py-1 text-sm bg-yellow-400 text-black font-mono rounded">
          SAMPLE MINI GAME PROJECT
        </span>

        <h2 className="text-3xl retro-text font-bold mb-4">
          Reflex Reaction Mini Game
        </h2>

        <p className="mb-4">
          Wait for the square to appear, then click it as fast as you can!
        </p>

        <div
          ref={gameAreaRef}
          className="relative mx-auto bg-black border-4 border-yellow-400 rounded-lg"
          style={{ width: 300, height: 300 }}
        >
          {isVisible && (
            <div
              onClick={handleSquareClick}
              className="absolute bg-yellow-400"
              style={{
                width: 50,
                height: 50,
                top: position.top,
                left: position.left,
                cursor: "pointer",
              }}
            />
          )}
        </div>

        <button
          onClick={spawnSquare}
          className="mt-4 px-4 py-2 bg-yellow-400 text-black font-mono rounded hover:scale-105 transition"
        >
          Start / Next Round
        </button>

        <p className="mt-4 font-mono text-xl">
          Reaction Time:{" "}
          {reactionTime !== null ? `${reactionTime} ms` : "--"}
        </p>
      </div>
    </div>
  );
}
