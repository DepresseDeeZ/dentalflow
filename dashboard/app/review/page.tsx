import { AppShell } from "@/components/AppShell";
import { DataSourceBanner } from "@/components/DataSourceBanner";
import { ReviewClient } from "@/components/ReviewClient";
import { getInquiries } from "@/lib/notion";

export const revalidate = 15;

export default async function ReviewPage() {
  const res = await getInquiries();
  return (
    <AppShell>
      <div className="space-y-6">
        <header className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Review Centre</h1>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              Approve or flag incoming messages. Changes appear right away and revert if Notion rejects the update.
            </p>
          </div>
          <DataSourceBanner source={res.source} note={res.note} />
        </header>

        <ReviewClient initialItems={res.items} />
      </div>
    </AppShell>
  );
}
