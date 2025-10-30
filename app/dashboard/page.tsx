import { Header } from '@/components/Header';
import { AuthorDashboard } from '@/components/AuthorDashboard';

export default function DashboardPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold mb-8 text-accent">Author Dashboard</h1>
        <AuthorDashboard />
      </main>
    </div>
  );
}
