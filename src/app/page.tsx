import { Header } from '@/components/header';
import DistributionListTable from '@/components/distribution-list-table';
import { getDistributionLists } from '@/lib/data';

export default async function Home() {
  const distributionLists = await getDistributionLists();

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 p-4 md:p-8">
        <DistributionListTable initialData={distributionLists} />
      </main>
    </div>
  );
}
