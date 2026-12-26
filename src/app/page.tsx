import { MicroCoachApp } from "@/components/MicroCoachApp";
import { getRuntimeMode } from "@/lib/mode";

export default function Home() {
  return <MicroCoachApp initialMode={getRuntimeMode()} />;
}
