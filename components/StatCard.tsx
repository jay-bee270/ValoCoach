import './stat-card.css';

interface StatCardProps {
  label: string;
  value: string;
  unit: string;
  icon: string;
}

export default function StatCard({ label, value, unit, icon }: StatCardProps) {
  return (
    <div className="stat-card">
      <div className="stat-icon">{icon}</div>
      <div className="stat-details">
        <span className="stat-label">{label}</span>
        <span className="stat-value">
          {value}
          <span className="stat-unit">{unit}</span>
        </span>
      </div>
    </div>
  );
}
