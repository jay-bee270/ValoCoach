'use client';

import React from "react"

import { Match } from '@/types/player';
import './match-modal.css';

interface MatchModalProps {
  match: Match;
  onClose: () => void;
}

export default function MatchModal({ match, onClose }: MatchModalProps) {
  const handleBackdropClick = (
    e: React.MouseEvent<HTMLDivElement, MouseEvent>
  ) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal-content">
        <button className="modal-close" onClick={onClose} aria-label="Close modal">
          ✕
        </button>

        <div className="modal-header">
          <h2 className="modal-title">Match Details</h2>
          <div className={`result-badge ${match.result.toLowerCase()}`}>
            {match.result === 'Won' && '✅ Victory'}
            {match.result === 'Lost' && '❌ Defeat'}
            {match.result === 'Draw' && '🤝 Draw'}
          </div>
        </div>

        <div className="modal-body">
          <div className="info-grid">
            <div className="info-item">
              <span className="info-label">Date & Time</span>
              <span className="info-value">{match.date_and_time}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Map</span>
              <span className="info-value">{match.map}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Agent</span>
              <span className="info-value">{match.agent}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Team</span>
              <span className="info-value">{match.team}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Total Rounds</span>
              <span className="info-value">{match.total_rounds}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Match ID</span>
              <span className="info-value code">{match.match_id}</span>
            </div>
          </div>

          <div className="stats-section">
            <h3 className="stats-heading">Performance Stats</h3>
            <div className="performance-grid">
              <div className="perf-stat">
                <span className="perf-icon">⚔️</span>
                <div className="perf-info">
                  <span className="perf-label">Kills</span>
                  <span className="perf-value">{match.kills}</span>
                </div>
              </div>
              <div className="perf-stat">
                <span className="perf-icon">💀</span>
                <div className="perf-info">
                  <span className="perf-label">Deaths</span>
                  <span className="perf-value">{match.deaths}</span>
                </div>
              </div>
              <div className="perf-stat">
                <span className="perf-icon">🤝</span>
                <div className="perf-info">
                  <span className="perf-label">Assists</span>
                  <span className="perf-value">{match.assists}</span>
                </div>
              </div>
              <div className="perf-stat">
                <span className="perf-icon">📊</span>
                <div className="perf-info">
                  <span className="perf-label">K/D Ratio</span>
                  <span className="perf-value">{match.kd_ratio.toFixed(2)}</span>
                </div>
              </div>
              <div className="perf-stat">
                <span className="perf-icon">📈</span>
                <div className="perf-info">
                  <span className="perf-label">ACS</span>
                  <span className="perf-value">{match.ACS}</span>
                </div>
              </div>
              <div className="perf-stat">
                <span className="perf-icon">🎯</span>
                <div className="perf-info">
                  <span className="perf-label">Headshot %</span>
                  <span className="perf-value">{match.headshot_percentage.toFixed(2)}%</span>
                </div>
              </div>
              <div className="perf-stat">
                <span className="perf-icon">💥</span>
                <div className="perf-info">
                  <span className="perf-label">Damage Made</span>
                  <span className="perf-value">{match.damage_made}</span>
                </div>
              </div>
              <div className="perf-stat">
                <span className="perf-icon">🛡️</span>
                <div className="perf-info">
                  <span className="perf-label">Damage Received</span>
                  <span className="perf-value">{match.damage_received}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="breakdown-section">
            <h3 className="breakdown-heading">Shot Breakdown</h3>
            <div className="breakdown-grid">
              <div className="breakdown-item">
                <span className="breakdown-label">Headshots</span>
                <span className="breakdown-value">{match.headshots}</span>
              </div>
              <div className="breakdown-item">
                <span className="breakdown-label">Bodyshots</span>
                <span className="breakdown-value">{match.bodyshots}</span>
              </div>
              <div className="breakdown-item">
                <span className="breakdown-label">Legshots</span>
                <span className="breakdown-value">{match.legshots}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
