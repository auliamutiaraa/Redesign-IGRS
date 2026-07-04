import { useState, useEffect, useMemo } from "react";
import * as gameApi from "@/lib/api/game";

export function useGames(filters = {}) {
  const filtersKey = useMemo(() => JSON.stringify(filters), [filters]);
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    gameApi.getGames(filters).then((res) => {
      if (!cancelled) {
        setData(res);
        setIsLoading(false);
      }
    }).catch((err) => {
      if (!cancelled) {
        setError(err);
        setIsLoading(false);
      }
    });
    return () => { cancelled = true; };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtersKey]);

  return { data, isLoading, error };
}

export function useGame(id) {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    gameApi.getGame(id).then((res) => {
      if (!cancelled) {
        setData(res);
        setIsLoading(false);
      }
    }).catch((err) => {
      if (!cancelled) {
        setError(err);
        setIsLoading(false);
      }
    });
    return () => { cancelled = true; };
  }, [id]);

  return { data, isLoading, error };
}

export async function createGame(data) {
  return gameApi.createGame(data);
}

export async function updateGame(id, data) {
  return gameApi.updateGame(id, data);
}

export async function deleteGame(id) {
  return gameApi.deleteGame(id);
}

export async function toggleGameStatus(id) {
  return gameApi.toggleGameStatus(id);
}
