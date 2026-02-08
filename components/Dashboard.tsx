'use client';

import { useState, useMemo } from 'react';
import { PlayerData, FilterType } from '@/types/player';
import Hero from './Hero';
import PlayerCard from './PlayerCard';
import OverallStats from './OverallStats';
import FilterButtons from './FilterButtons';
import MatchHistory from './MatchHistory';
import './dashboard.css';

interface DashboardProps {
  playerData: PlayerData;
}

export default function Dashboard({ playerData }: DashboardProps) {
  const [filter, setFilter] = useState<FilterType>('All');

  const filteredMatches = useMemo(() => {
    if (filter === 'All') return playerData.matches;
    return playerData.matches.filter((match) => match.result === filter);
  }, [playerData.matches, filter]);

  return (
    <div className="dashboard-container">
      <Hero playerName={playerData.player_name} />

      <main className="dashboard-main">
        <div className="dashboard-grid">
          <section className="player-section">
            <PlayerCard playerData={playerData} />
          </section>

          <section className="stats-section">
            <OverallStats playerData={playerData} />
          </section>
        </div>

        <section className="matches-section">
          <div className="matches-header">
            <h2 className="section-title">📊 Match History</h2>
            <p className="section-subtitle">
              {filteredMatches.length} matches ({filter})
            </p>
          </div>

          <FilterButtons currentFilter={filter} onFilterChange={setFilter} />

          <MatchHistory matches={filteredMatches} />
        </section>
      </main>
    </div>
  );
}
