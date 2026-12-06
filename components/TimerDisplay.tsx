export default function TimerDisplay({
  remainingTime,
}: {
  remainingTime: number;
}) {
  if (remainingTime === 0) {
    return <div className="heading m-auto text-green-400">Done</div>;
  }

  const seconds = String(remainingTime % 60).padStart(2, "0");

  if (remainingTime <= 15) {
    return <div className="heading timer-pulse m-auto text-center">{seconds}</div>;
  }

  const hours = Math.floor(remainingTime / 3600);
  const minutes = Math.floor((remainingTime % 3600) / 60);
  const time = hours
    ? `${hours}:${String(minutes).padStart(2, "0")}:${seconds}`
    : `${minutes}:${seconds}`;

  return (
    <div className="heading text-center m-auto">
      <div className="text-sm">Remaining</div>
      <span>{time}</span>
    </div>
  );
}
