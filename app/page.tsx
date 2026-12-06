import CircularCountdown from "@/components/CircularCountdown";

export default function Home() {
  return (
    <main className="section max-w-140 mx-auto">
      <h1 className="tag">Set the goal - and keep it</h1>
      <div className="w-full flex flex-col gap-3 justify-center items-center">
        <CircularCountdown />
      </div>
    </main>
  );
}
