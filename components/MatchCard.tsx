'use client';

import { Match } from '@/types/player';
import './match-card.css';

interface MatchCardProps {
  match: Match;
  onClick: () => void;
}

export default function MatchCard({ match, onClick }: MatchCardProps) {
  const resultClass =
    match.result === 'Won'
      ? 'won'
      : match.result === 'Lost'
        ? 'lost'
        : 'draw';

  return (
    <div
      className={`match-card ${resultClass}`}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          onClick();
        }
      }}
    >
      <div className="match-header">
        <div className="match-result-badge">
          {match.result === 'Won' && '✅ Won'}
          {match.result === 'Lost' && '❌ Lost'}
          {match.result === 'Draw' && '🤝 Draw'}
        </div>
        <span className="match-date">{match.date_and_time}</span>
      </div>

      <div className="match-details">
        <div className="match-detail-item">
          <span className="detail-label">Map</span>
          <span className="detail-value">{match.map}</span>
        </div>
        <div className="match-detail-item">
          <span className="detail-label">Agent</span>
          <span className="detail-value">{match.agent}</span>
        </div>
      </div>

      <div className="match-stats">
        <div className="stat-item">
          <span className="stat-icon">⚔️</span>
          <div className="stat-info">
            <span className="stat-value">{match.kills}K</span>
            <span className="stat-label">Kills</span>
          </div>
        </div>
        <div className="stat-item">
          <span className="stat-icon">💀</span>
          <div className="stat-info">
            <span className="stat-value">{match.deaths}D</span>
            <span className="stat-label">Deaths</span>
          </div>
        </div>
        <div className="stat-item">
          <span className="stat-icon">🤝</span>
          <div className="stat-info">
            <span className="stat-value">{match.assists}A</span>
            <span className="stat-label">Assists</span>
          </div>
        </div>
        <div className="stat-item">
          <span className="stat-icon">📈</span>
          <div className="stat-info">
            <span className="stat-value">{match.ACS}</span>
            <span className="stat-label">ACS</span>
          </div>
        </div>
      </div>

      <div className="match-footer">
        <span className="rounds-info">
          {match.total_rounds} Rounds | K/D: {match.kd_ratio.toFixed(2)}
        </span>
        <span className="click-hint">Click for details →</span>
      </div>
    </div>
  );
}
