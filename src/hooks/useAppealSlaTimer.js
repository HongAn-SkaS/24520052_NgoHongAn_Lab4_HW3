
import { useEffect, useState } from "react";

export default function useAppealSlaTimer(
  targetEpochMs,
  serverOffsetMs = 0
) {
  const calculateRemaining = () =>
    Math.max(0, targetEpochMs - (Date.now() + serverOffsetMs));

  const [remainingMs, setRemainingMs] = useState(calculateRemaining);

  useEffect(() => {
    let intervalId;

    const resyncTimerWithServer = () => {
      const remaining = calculateRemaining();
      setRemainingMs(remaining);
    };

    const startTimer = () => {
      if (intervalId !== undefined) {
        clearInterval(intervalId);
      }

      resyncTimerWithServer();

      if (document.visibilityState === "visible") {
        intervalId = window.setInterval(resyncTimerWithServer, 250);
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        startTimer();
      } else if (intervalId !== undefined) {
        clearInterval(intervalId);
        intervalId = undefined;
      }
    };

    startTimer();

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    return () => {
      if (intervalId !== undefined) {
        clearInterval(intervalId);
      }

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );
    };
  }, [targetEpochMs, serverOffsetMs]);

  const totalSeconds = Math.ceil(remainingMs / 1000);

  return {
    remainingMs,
    hours: Math.floor(totalSeconds / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    isExpired: remainingMs <= 0,
  };
}
