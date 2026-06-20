export default function Particles() {
  const particles = [...Array(25)];

  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
      {particles.map((_, i) => (
        <span
          key={i}
          className="absolute w-1 h-1 bg-purple-400 rounded-full opacity-40 animate-pulse"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
        />
      ))}
    </div>
  );
}