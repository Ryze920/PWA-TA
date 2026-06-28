// src/services/offlineService.js
// Service untuk detect dan handle offline/online status
import { useState, useEffect } from "react";
let isOnline = navigator.onLine;

export const useOfflineStatus = () => {
  const [offline, setOffline] = useState(!navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setOffline(false);
    const handleOffline = () => setOffline(true);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return offline;
};

export const getOnlineStatus = () => isOnline;

export const listenToOnlineStatus = (callback) => {
  const handleOnline = () => {
    isOnline = true;
    callback(true);
  };

  const handleOffline = () => {
    isOnline = false;
    callback(false);
  };

  window.addEventListener("online", handleOnline);
  window.addEventListener("offline", handleOffline);

  return () => {
    window.removeEventListener("online", handleOnline);
    window.removeEventListener("offline", handleOffline);
  };
};

export default {
  getOnlineStatus,
  listenToOnlineStatus,
  useOfflineStatus,
};
