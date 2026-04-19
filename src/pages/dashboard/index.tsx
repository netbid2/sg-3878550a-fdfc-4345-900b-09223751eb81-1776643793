import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { SEO } from "@/components/SEO";
import { DashboardSidebar } from "@/components/DashboardSidebar";
import { ServiceSearch } from "@/components/ServiceSearch";
import { ActiveNumbersTable } from "@/components/ActiveNumbersTable";
import { authService } from "@/services/authService";

export default function Dashboard() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const session = await authService.getCurrentSession();
    if (!session) {
      router.push("/");
      return;
    }
    setLoading(false);
  };

  const handlePurchase = () => {
    setRefreshKey((prev) => prev + 1);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <>
      <SEO
        title="Dashboard - DaisySMS.us"
        description="Manage your virtual numbers and wallet balance"
      />

      <div className="flex min-h-screen">
        <DashboardSidebar />

        <main className="flex-1 p-8">
          <div className="max-w-6xl mx-auto space-y-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">Get a Number</h1>
              <p className="text-foreground/70">
                Purchase a virtual number for OTP verification
              </p>
            </div>

            <ServiceSearch onPurchase={handlePurchase} />

            <ActiveNumbersTable key={refreshKey} />
          </div>
        </main>
      </div>
    </>
  );
}