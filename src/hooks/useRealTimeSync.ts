import { useState, useEffect, useCallback } from 'react';

export interface SyncData {
  performanceIndex: string;
  velocity: number;
  efficiency: number;
}

export interface SyncUpdate {
  type: 'DATA_UPDATE';
  timestamp: string;
  data: SyncData;
}

export function useRealTimeSync() {
  const [data, setData] = useState<SyncData | null>(null);
  const [lastUpdate, setLastUpdate] = useState<string | null>(null);
  const [status, setStatus] = useState<'connecting' | 'connected' | 'disconnected'>('connecting');
  const [error, setError] = useState<string | null>(null);

  const connect = useCallback(() => {
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const wsUrl = `${protocol}//${window.location.host}`;
    const socket = new WebSocket(wsUrl);

    socket.onopen = () => {
      setStatus('connected');
      setError(null);
      console.log('WebSocket connected');
    };

    socket.onmessage = (event) => {
      try {
        const message: SyncUpdate = JSON.parse(event.data);
        if (message.type === 'DATA_UPDATE') {
          setData(message.data);
          setLastUpdate(message.timestamp);
        }
      } catch (err) {
        console.error('Failed to parse WebSocket message:', err);
      }
    };

    socket.onclose = () => {
      setStatus('disconnected');
      console.log('WebSocket disconnected, retrying in 5s...');
      setTimeout(connect, 5000);
    };

    socket.onerror = (err) => {
      setError('WebSocket error');
      console.error('WebSocket error:', err);
    };

    return () => {
      socket.close();
    };
  }, []);

  useEffect(() => {
    const cleanup = connect();
    return cleanup;
  }, [connect]);

  return { data, lastUpdate, status, error };
}
