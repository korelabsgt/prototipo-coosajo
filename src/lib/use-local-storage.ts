"use client";

import * as React from "react";

const STORAGE_EVENT = "coosajo-storage-sync";

export function useLocalStorageState<T>(
  key: string,
  initialValue: T
): [T, (updater: T | ((prev: T) => T)) => void] {
  const initialJson = React.useMemo(
    () => JSON.stringify(initialValue),
    [initialValue]
  );

  const subscribe = React.useCallback(
    (onStoreChange: () => void) => {
      const handleStorage = (e: StorageEvent) => {
        if (e.key === null || e.key === key) onStoreChange();
      };
      const handleCustom = (e: Event) => {
        const custom = e as CustomEvent<string>;
        if (!custom.detail || custom.detail === key) onStoreChange();
      };
      window.addEventListener("storage", handleStorage);
      window.addEventListener(STORAGE_EVENT, handleCustom);
      return () => {
        window.removeEventListener("storage", handleStorage);
        window.removeEventListener(STORAGE_EVENT, handleCustom);
      };
    },
    [key]
  );

  const getSnapshot = React.useCallback(() => {
    try {
      return window.localStorage.getItem(key) ?? initialJson;
    } catch {
      return initialJson;
    }
  }, [key, initialJson]);

  const getServerSnapshot = React.useCallback(
    () => initialJson,
    [initialJson]
  );

  const rawValue = React.useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const value = React.useMemo<T>(() => {
    try {
      return JSON.parse(rawValue) as T;
    } catch {
      return initialValue;
    }
  }, [rawValue, initialValue]);

  const setValue = React.useCallback(
    (updater: T | ((prev: T) => T)) => {
      try {
        const currentRaw = window.localStorage.getItem(key);
        const current = currentRaw
          ? (JSON.parse(currentRaw) as T)
          : initialValue;
        const next =
          typeof updater === "function"
            ? (updater as (prev: T) => T)(current)
            : updater;
        window.localStorage.setItem(key, JSON.stringify(next));
        window.dispatchEvent(
          new CustomEvent<string>(STORAGE_EVENT, { detail: key })
        );
      } catch {
        // Ignorar errores de cuota o almacenamiento privado
      }
    },
    [key, initialValue]
  );

  return [value, setValue];
}
