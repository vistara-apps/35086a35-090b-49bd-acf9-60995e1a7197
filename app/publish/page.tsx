import { Header } from '@/components/Header';
import { PublishForm } from '@/components/PublishForm';

export default function PublishPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold mb-8 text-accent">Publish Article</h1>
        <PublishForm />
      </main>
    </div>
  );
}
