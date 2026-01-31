import React, { useEffect, useState } from "react";

interface TimerProps {
  isActive: boolean;
  isPaused: boolean;
  initialSeconds: number;
  onTick: (seconds: number) => void;
}

export default function Timer({ isActive, isPaused, initialSeconds, onTick }: TimerProps) {
  const [localSeconds, setLocalSeconds] = useState(initialSeconds);

  // keep in sync when initialSeconds prop changes (e.g., reset)
  useEffect(() => setLocalSeconds(initialSeconds), [initialSeconds]);

  useEffect(() => {
    if (!isActive || isPaused) return;

    const interval = setInterval(() => {
      setLocalSeconds((s) => {
        const ns = s + 1;
        onTick(ns);
        return ns;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, isPaused, onTick]);

  const minutes = Math.floor(localSeconds / 60);
  const seconds = localSeconds % 60;

  return (
    <div className="text-center text-xl font-semibold mb-4">
      {minutes.toString().padStart(2, "0")}:
      {seconds.toString().padStart(2, "0")}
    </div>
  );
}
