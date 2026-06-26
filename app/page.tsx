import LandingPage from "@/components/pages/LandingPage";
import ComingSoonPage from "@/components/pages/ComingSoonPage";

export default function App() {
  const isMaintenance = process.env.NEXT_PUBLIC_MAINTENANCE_MODE === "true";

  if (isMaintenance) {
    return <ComingSoonPage />;
  }

  return (
    <LandingPage />
  );
}