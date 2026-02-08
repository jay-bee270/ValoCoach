import './hero.css';

interface HeroProps {
  playerName: string;
}

export default function Hero({ playerName }: HeroProps) {
  return (
    <section className="hero">
      <div className="hero-backdrop"></div>
      <div className="hero-content">
        <span className="hero-badge">🎮 Valorant Player Dashboard</span>
        <h1 className="hero-title">{playerName}</h1>
        <p className="hero-subtitle">
          Performance analytics & match history insights
        </p>
      </div>
    </section>
  );
}
