import { CompanyFolderNavigation } from '@/features/company-folder-navigation';
import { useCompanyQueryCache } from '@/features/company-folder-navigation/model';

export default function CompanyNavigationDemoPage() {
  const [selectedCompanyId, setSelectedCompanyId] = useCompanyQueryCache();

  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl px-4 py-8 md:px-6">
      <section className="rounded-xl border border-border bg-card p-6 shadow-sm">
        <header className="mb-6 space-y-1">
          <h1 className="text-xl font-semibold">Company Folder Navigation Demo</h1>
          <p className="text-sm text-muted-foreground">
            Базовая SPA-демонстрация модуля навигации по дереву компаний (FSD + React Query + axios + Tailwind).
          </p>
        </header>
        <CompanyFolderNavigation selectedCompanyId={selectedCompanyId} onSelect={setSelectedCompanyId} />
      </section>
    </main>
  );
}
