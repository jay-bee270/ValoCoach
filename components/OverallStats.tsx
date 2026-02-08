import { PlayerData } from '@/types/player';
import StatCard from './StatCard';
import './overall-stats.css';

interface OverallStatsProps {
  playerData: PlayerData;
}

export default function OverallStats({ playerData }: OverallStatsProps) {
  return (
    <div className="overall-stats">
      <h3 className="stats-title">Overall Performance</h3>

      <div className="stats-grid">
        <StatCard
          label="K/D Ratio"
          value={playerData.overall_kd_ratio.toFixed(2)}
          unit=""
          icon="⚔️"
        />
        <StatCard
          label="ACS"
          value={playerData.overall_ACS.toFixed(2)}
          unit=""
          icon="📈"
        />
        <StatCard
          label="Headshot %"
          value={playerData.overall_headshot_percentage.toFixed(2)}
          unit="%"
          icon="🎯"
        />
        <StatCard
          label="Win Rate"
          value={playerData.overall_win_percent.toFixed(2)}
          unit="%"
          icon="🏆"
        />
      </div>
    </div>
  );
}
