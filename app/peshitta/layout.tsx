import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { PeshittaPrefsProvider } from "@/components/peshitta/PeshittaPrefs";

export default function PeshittaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <PeshittaPrefsProvider>{children}</PeshittaPrefsProvider>
      <Footer />
    </div>
  );
}
