import { createFileRoute } from "@tanstack/react-router";
import { NightTill } from "@/components/night-till";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <NightTill />;
}
