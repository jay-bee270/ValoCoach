'use client';

import { useState, useEffect } from 'react';
import Dashboard from '@/components/Dashboard';
import { PlayerData } from '@/types/player';
import './styles.css';

export default function Page() {
  const [playerData, setPlayerData] = useState<PlayerData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPlayerData = async () => {
      try {
        const response = await fetch('/player.json');
        if (!response.ok) throw new Error('Failed to load player data');
        const data = await response.json();
        setPlayerData(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load player data');
        setPlayerData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchPlayerData();
  }, []);

  if (loading) {
    return <LoadingState />;
  }

  if (error || !playerData) {
    return <ErrorState message={error || 'No player data available'} />;
  }

  return <Dashboard playerData={playerData} />;
}

function LoadingState() {
  return (
    <div className="loading-container">
      <div className="spinner"></div>
      <p className="loading-text">Loading player data...</p>
    </div>
  );
}

function ErrorState({ message }: { message: string }) {
  return (
    <div className="error-container">
      <h2 className="error-title">⚠️ Error</h2>
      <p className="error-message">{message}</p>
    </div>
  );
}
