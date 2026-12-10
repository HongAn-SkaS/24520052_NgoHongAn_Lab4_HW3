
import { useCallback, useEffect, useState } from "react";

export default function useAppealSlaTimer(
  targetEpochMs,
  serverOffsetMs = 0
) {
  const calculateRemaining = useCallback(
    () => Math.max(0, targetEpochMs - (Date.now() + serverOffsetMs)),
    [targetEpochMs, serverOffsetMs]
  );

  const [remainingMs, setRemainingMs] = useState(calculateRemaining);

  useEffect(() => {
    let intervalId;

    const resyncTimerWithServer = () => {
      setRemainingMs(calculateRemaining());
    };

    const startTimer = () => {
      if (intervalId !== undefined) {
        window.clearInterval(intervalId);
      }

      resyncTimerWithServer();

      if (document.visibilityState === "visible") {
        intervalId = window.setInterval(
          resyncTimerWithServer,
          250
        );
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        startTimer();
      } else if (intervalId !== undefined) {
        window.clearInterval(intervalId);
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
        window.clearInterval(intervalId);
      }

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );
    };
  }, [calculateRemaining]);

  return {
    remainingMs,
    hours: Math.floor(Math.ceil(remainingMs / 1000) / 3600),
    minutes: Math.floor((Math.ceil(remainingMs / 1000) % 3600) / 60),
    seconds: Math.ceil(remainingMs / 1000) % 60,
    isExpired: remainingMs <= 0,
  };
}
