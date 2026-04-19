import { SEO } from "@/components/SEO";
import { DashboardSidebar } from "@/components/DashboardSidebar";
import { ServiceSearch } from "@/components/ServiceSearch";
import { ActiveNumbersTable } from "@/components/ActiveNumbersTable";

export default function Dashboard() {
  return (
    <>
      <SEO
        title="Dashboard - DaisySMS.us"
        description="Manage your virtual numbers and receive OTP codes"
      />
      
      <div className="flex min-h-screen bg-background">
        <DashboardSidebar />
        
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto space-y-8">
            <ServiceSearch />
            <ActiveNumbersTable />
          </div>
        </main>
      </div>
    </>
  );
}