'use client';

import { useState } from 'react';
import { Match } from '@/types/player';
import MatchCard from './MatchCard';
import MatchModal from './MatchModal';
import './match-history.css';

interface MatchHistoryProps {
  matches: Match[];
}

export default function MatchHistory({ matches }: MatchHistoryProps) {
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);

  if (matches.length === 0) {
    return (
      <div className="no-matches">
        <p>No matches found for this filter.</p>
      </div>
    );
  }

  return (
    <>
      <div className="matches-list">
        {matches.map((match) => (
          <MatchCard
            key={match.match_id}
            match={match}
            onClick={() => setSelectedMatch(match)}
          />
        ))}
      </div>

      {selectedMatch && (
        <MatchModal
          match={selectedMatch}
          onClose={() => setSelectedMatch(null)}
        />
      )}
    </>
  );
}
