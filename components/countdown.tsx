import React, { useEffect, useState } from "react";
import moment from "moment";

interface CountdownTimerProps {
  durationSeconds?: number;
  durationISO?: string;
  onComplete?: () => void;
}

export const CountdownTimer: React.FC<CountdownTimerProps> = ({
  durationSeconds,
  durationISO,
  onComplete,
}) => {
  const getInitialTimeLeft = () => {
    if (durationISO) {
      const target = moment(durationISO);
      const now = moment();
      const diffInSeconds = Math.max(0, target.diff(now, "seconds"));
      return diffInSeconds;
    }
    return durationSeconds ?? 0;
  };

  const [timeLeft, setTimeLeft] = useState(getInitialTimeLeft);

  useEffect(() => {
    if (timeLeft <= 0) {
      if (onComplete) onComplete();
      return;
    }

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          if (onComplete) onComplete();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timeLeft, onComplete]);

  const formattedTime = moment.utc(timeLeft * 1000).format("mm:ss");

  return formattedTime;
};
