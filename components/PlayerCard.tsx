import { PlayerData } from '@/types/player';
import './player-card.css';

interface PlayerCardProps {
  playerData: PlayerData;
}

export default function PlayerCard({ playerData }: PlayerCardProps) {
  return (
    <div className="player-card">
      <div className="player-avatar-wrapper">
        <img
          src={playerData.player_card_link || "/placeholder.svg"}
          alt={playerData.player_name}
          className="player-avatar"
        />
        <div className="player-badge">{playerData.player_account_level}</div>
      </div>

      <div className="player-info">
        <h2 className="player-name">{playerData.player_name}</h2>

        <div className="rank-container">
          <div className="rank-item">
            <span className="rank-label">Current Rank</span>
            <span className="rank-value">{playerData.current_rank}</span>
          </div>
          <div className="rank-item">
            <span className="rank-label">Peak Rank</span>
            <span className="rank-value peak">{playerData.peak_rank}</span>
          </div>
        </div>

        <div className="rank-stats">
          <div className="stat-row">
            <span className="stat-label">Leaderboard Placement:</span>
            <span className="stat-value">#{playerData.leaderboard_placement}</span>
          </div>
          <div className="stat-row">
            <span className="stat-label">Protection Shields:</span>
            <span className="stat-value">{playerData.rank_protection_shields}</span>
          </div>
        </div>
      </div>

      <div className="featured-info">
        <div className="featured-item">
          <span className="featured-label">Top Agent</span>
          <span className="featured-value">{playerData.top_agent}</span>
        </div>
        <div className="featured-item">
          <span className="featured-label">Best Map</span>
          <span className="featured-value">{playerData.best_map}</span>
        </div>
        <div className="featured-item">
          <span className="featured-label">Worst Map</span>
          <span className="featured-value">{playerData.worst_map}</span>
        </div>
      </div>
    </div>
  );
}
