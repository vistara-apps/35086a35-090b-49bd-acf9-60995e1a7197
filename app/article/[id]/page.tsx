import { ArticleView } from '@/components/ArticleView';

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  
  return (
    <div className="min-h-screen">
      <ArticleView articleId={id} />
    </div>
  );
}
