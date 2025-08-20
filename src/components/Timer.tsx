import React, { useEffect } from "react";

interface TimerProps {
  isActive: boolean;
  isPaused: boolean;
  initialSeconds: number;
  onTick: (seconds: number) => void;
}

export default function Timer({ isActive, isPaused, initialSeconds, onTick }: TimerProps) {
  useEffect(() => {
    if (!isActive || isPaused) return;

    const interval = setInterval(() => {
      onTick(initialSeconds + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, isPaused, onTick]);

  const minutes = Math.floor(initialSeconds / 60);
  const seconds = initialSeconds % 60;

  return (
    <div className="text-center text-xl font-semibold mb-4">
      ⏱ {minutes.toString().padStart(2, "0")}:
      {seconds.toString().padStart(2, "0")}
    </div>
  );
}
