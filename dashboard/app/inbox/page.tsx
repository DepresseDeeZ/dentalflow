import { AppShell } from "@/components/AppShell";
import { DataSourceBanner } from "@/components/DataSourceBanner";
import { InboxClient } from "@/components/InboxClient";
import { getInquiries } from "@/lib/notion";

export const revalidate = 15;

export default async function InboxPage() {
  const res = await getInquiries();
  return (
    <AppShell>
      <div className="space-y-6">
        <header className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Inbox</h1>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              Search and filter classified inquiries, AI summaries, and German draft replies.
            </p>
          </div>
          <DataSourceBanner source={res.source} note={res.note} />
        </header>

        <InboxClient initialItems={res.items} />
      </div>
    </AppShell>
  );
}
