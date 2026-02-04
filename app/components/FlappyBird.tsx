type FlappyBirdProps = {
  top: number;        // vertical position in %
  duration: number;   // animation duration in seconds
  delay: number;      // animation delay in seconds
  size?: number;      // optional width in px
};

export default function FlappyBird({ top, duration, delay, size = 60 }: FlappyBirdProps) {
  return (
    <div
      className="flappy-bird"
      style={{
        top: `${top}%`,
        width: `${size}px`,
        height: `${(size * 3) / 4}px`, // maintain bird aspect ratio
        animationDuration: `${duration}s`,
        animationDelay: `${delay}s`,
      }}
      aria-hidden="true"
    />
  );
}
