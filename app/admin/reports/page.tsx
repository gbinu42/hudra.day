import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import ReportsManager from "@/components/admin/ReportsManager";
import { Button } from "@/components/ui/button";

export default function AdminReportsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-16">
        <ProtectedRoute requiredRole="admin">
          <Button variant="ghost" size="sm" className="mb-4" asChild>
            <Link href="/admin">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Admin Panel
            </Link>
          </Button>
          <div className="mb-8 text-center">
            <h1 className="mb-2 text-3xl font-bold text-foreground">
              Reported Mistakes
            </h1>
            <p className="text-muted-foreground">
              Mistakes that readers found in the Peshitta
            </p>
          </div>
          <ReportsManager />
        </ProtectedRoute>
      </div>
      <Footer />
    </div>
  );
}
