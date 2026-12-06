"use client";

import { useState, type FormEvent } from "react";
import { CountdownCircleTimer } from "react-countdown-circle-timer";
import TimeWheel from "./TimeWheel";
import TimerControls from "./TimerControls";
import TimerDisplay from "./TimerDisplay";

type TimerStatus = "idle" | "running" | "paused" | "done";

export default function CircularCountdown() {
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [duration, setDuration] = useState(0);
  const [status, setStatus] = useState<TimerStatus>("idle");
  const [askToStop, setAskToStop] = useState(false);

  function startTimer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const totalSeconds = hours * 3600 + minutes * 60;
    if (totalSeconds === 0) return;

    setDuration(totalSeconds);
    setStatus("running");
  }

  function togglePause() {
    setStatus(status === "running" ? "paused" : "running");
  }

  function stopTimer() {
    setStatus("idle");
    setAskToStop(false);
    setHours(0);
    setMinutes(0);
  }

  return (
    <div className="h-full w-full pt-6">
      {status !== "idle" ? (
        <div className="grid w-full grid-cols-2 items-center gap-3 sm:gap-6">
          <div className="col-span-2 mx-auto">
            <CountdownCircleTimer
              size={250}
              onComplete={() => setStatus("done")}
              strokeWidth={25}
              isPlaying={status === "running"}
              duration={duration}
              trailStrokeWidth={15}
              colorsTime={[duration, 20, 15.5, 5, 0]}
              colors={["#5246e5", "#5246e5", "#e4dcff", "#f7b801", "#f8e77c"]}
              trailColor="#e4dcff"
            >
              {({ remainingTime }) => (
                <TimerDisplay remainingTime={remainingTime} />
              )}
            </CountdownCircleTimer>
          </div>
          <TimerControls
            isComplete={status === "done"}
            isPlaying={status === "running"}
            askToStop={askToStop}
            onAskToStop={() => setAskToStop(true)}
            onStop={stopTimer}
            onTogglePause={togglePause}
          />
        </div>
      ) : (
        <form onSubmit={startTimer} className="gap-6 mx-auto grid grid-cols-[1fr_auto_1fr]">
            <label
              id="hours-label"
              className="text-center text-ink/50 font-nunito font-semibold uppercase text-xs tracking-widest"
            >
              Hours
            </label>
            <label
              id="minutes-label"
              className="text-center col-start-3 text-ink/50 font-nunito font-semibold uppercase text-xs tracking-widest"
            >
              Minutes
            </label>
            <TimeWheel
              labelledBy="hours-label"
              unit="hour"
              count={24}
              initialValue={0}
              onChange={setHours}
            />
            <div
              className="heading col-start-2 row-start-2 row-span-1 my-auto"
              aria-hidden="true"
            >
              :
            </div>
            <TimeWheel
              labelledBy="minutes-label"
              unit="minute"
              count={60}
              initialValue={0}
              onChange={setMinutes}
            />
          <button type="submit" className="button col-span-full w-full">
            Start Walkometer
          </button>
        </form>
      )}
    </div>
  );
}
