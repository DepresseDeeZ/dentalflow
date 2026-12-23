import { AppShell } from "@/components/AppShell";
import { CopyCodeBlock } from "@/components/CopyCodeBlock";

const CLONE_CMD = `git clone https://github.com/DepresseDeeZ/dentalflow.git
cd dentalflow`;

const DOCKER_CMD = `# Standard (macOS / Linux / Windows)
docker compose up -d

# Windows PowerShell tip if C:\\Windows\\system32\\docker shadows docker.exe:
docker.exe compose up -d`;

const NOTION_BOOTSTRAP_CMD = `python scripts/setup_notion.py`;

const DASHBOARD_ENV_CMD = `cd dashboard
cp .env.local.example .env.local

# Windows PowerShell:
# Copy-Item .env.local.example .env.local`;

const DASHBOARD_START_CMD = `cd dashboard
npm install
npm run build
npm run start`;

const CURL_INTAKE = `curl -X POST http://localhost:3000/api/intake \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "Anna Becker",
    "email": "anna.becker@example.com",
    "source": "webflow_contact_form",
    "website": "https://example.com",
    "message": "Ich habe starke Zahnschmerzen und brauche dringend einen Termin."
  }'`;

const FETCH_SNIPPET = `async function submitInquiry(formData) {
  const res = await fetch("http://localhost:3000/api/intake", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      // Include only when INTAKE_WEBHOOK_SECRET is set on the server (keep secrets server-side!)
      // "Authorization": "Bearer YOUR_SERVER_SECRET"
    },
    body: JSON.stringify({
      name: formData.name,
      email: formData.email,
      company: formData.company || "",
      source: "custom_website_form",
      message: formData.message,
    }),
  });
  return res.json();
}`;

const WORKFLOWS = [
  {
    file: "workflows/level-1/dentalflow-l1-router.json",
    name: "DentalFlow - L1 Router",
    nodes: "Gemini 3.6 Flash · Notion Inquiries",
  },
  {
    file: "workflows/level-2/dentalflow-l2-trust.json",
    name: "DentalFlow - L2 Trust",
    nodes: "4× Gemini 3.6 Flash · Notion Inquiries (dedupe + save)",
  },
  {
    file: "workflows/level-2/dentalflow-error-handler.json",
    name: "DentalFlow - Error Handler",
    nodes: "Notion Error Log (publish, then select as Error Workflow)",
  },
  {
    file: "workflows/level-3/dentalflow-l3-weekly-report.json",
    name: "DentalFlow - L3 Weekly Report",
    nodes: "Inquiries + Error Log · Gemini 3.6 Flash · Weekly Reports",
  },
  {
    file: "workflows/level-3/dentalflow-l3-clickup-escalation.json",
    name: "DentalFlow - L3 ClickUp Escalation (Template)",
    nodes: "Optional ClickUp credential + List ID (customer + high only)",
  },
  {
    file: "workflows/level-4/dentalflow-l4-research.json",
    name: "DentalFlow - L4 Research",
    nodes: "Pure-JS SSRF filter · Gemini 3.6 Flash · Research Records",
  },
];

const RESPONSE_CODES = [
  { code: "201", label: "Created", desc: "Validated, deduplicated, and stored (or returned in demo mode)." },
  { code: "200", label: "Duplicate", desc: "Matching dedupeKey already exists; ignored idempotently." },
  { code: "400", label: "Bad Request", desc: "Missing/invalid field or blocked SSRF URL in website." },
  { code: "401", label: "Unauthorized", desc: "INTAKE_WEBHOOK_SECRET is set and Bearer token did not match." },
  { code: "413", label: "Payload Too Large", desc: "Request body exceeds the 32 KB limit." },
  { code: "415", label: "Unsupported Media", desc: "Content-Type header is not application/json." },
  { code: "429", label: "Too Many Requests", desc: "Rate limit exceeded (20/min per IP); includes Retry-After." },
];

const JUMP_LINKS = [
  { href: "#prerequisites", label: "Prerequisites" },
  { href: "#docker-n8n", label: "Docker & n8n" },
  { href: "#notion", label: "Notion Setup" },
  { href: "#workflows", label: "Import Workflows" },
  { href: "#dashboard-env", label: "Dashboard .env" },
  { href: "#external-forms", label: "External Forms" },
  { href: "#troubleshooting", label: "Troubleshooting" },
];

const TROUBLESHOOTING = [
  {
    issue: "docker compose prints nothing on Windows",
    fix: "C:\\Windows\\system32\\docker may shadow docker.exe. Run docker.exe compose up -d instead.",
  },
  {
    issue: "Notion database dropdown is empty in n8n",
    fix: "Open your DentalFlow Operations parent page in Notion, click ••• → Connections, and connect your DentalFlow integration.",
  },
  {
    issue: "Gemini returns 404 (resource not found)",
    fix: "Deprecated models like gemini-2.5-flash fail on current endpoints. Select Gemini 3.6 Flash in each Gemini node.",
  },
  {
    issue: "TypeError: __webpack_modules__[moduleId] is not a function",
    fix: "Stale .next/ chunks after config changes. Delete dashboard/.next, run npm run build, then restart npm run start.",
  },
];

export default function SetupGuidePage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-4xl space-y-10 pb-12">
        <header className="space-y-3 border-b border-zinc-200 pb-6 dark:border-white/[0.08]">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Setup &amp; Connect Guide
          </h1>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Run DentalFlow from a fresh clone and connect Docker, n8n, Notion, Gemini 3.6 Flash,
            and external web forms. All secrets stay local in n8n Credentials or{" "}
            <code className="font-mono text-zinc-800 dark:text-zinc-200">dashboard/.env.local</code>.
          </p>
          <nav className="flex flex-wrap gap-2 pt-2">
            {JUMP_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="t-press rounded-full border border-zinc-200 px-3 py-1 font-mono text-[11px] text-zinc-600 hover:border-[#00e599]/50 hover:text-zinc-900 dark:border-white/[0.1] dark:text-zinc-400 dark:hover:text-[#00e599]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </header>

        {/* Prerequisites */}
        <section id="prerequisites" className="scroll-mt-6 space-y-4">
          <h2 className="text-lg font-semibold tracking-tight">Prerequisites &amp; Clone</h2>
          <ul className="grid gap-2 text-sm text-zinc-600 dark:text-zinc-400 sm:grid-cols-2">
            <li className="card p-3">Docker Desktop (running)</li>
            <li className="card p-3">Node.js 20–24 &amp; npm</li>
            <li className="card p-3">Python 3.10+ (stdlib only, no pip install)</li>
            <li className="card p-3">Notion account + Google AI Studio Gemini key</li>
          </ul>
          <CopyCodeBlock title="shell" code={CLONE_CMD} />
        </section>

        {/* 1. Docker & n8n */}
        <section id="docker-n8n" className="scroll-mt-6 space-y-4">
          <h2 className="text-lg font-semibold tracking-tight">1. Start n8n with Docker</h2>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            The provided <code className="font-mono text-zinc-800 dark:text-zinc-200">docker-compose.yml</code>{" "}
            binds n8n strictly to <code className="font-mono text-zinc-800 dark:text-zinc-200">127.0.0.1:5678</code>{" "}
            with timezone <code className="font-mono text-zinc-800 dark:text-zinc-200">Europe/Berlin</code>{" "}
            and a persistent volume <code className="font-mono text-zinc-800 dark:text-zinc-200">n8n_data</code>.
          </p>
          <CopyCodeBlock title="PowerShell / Terminal" code={DOCKER_CMD} />
          <ol className="list-decimal space-y-1.5 pl-5 text-sm text-zinc-600 dark:text-zinc-400">
            <li>Open <code className="font-mono text-zinc-800 dark:text-zinc-200">http://localhost:5678</code> and create your local owner account.</li>
            <li>Go to <strong>Overview → Credentials → Create Credential</strong>.</li>
            <li>Add <strong>Notion API</strong> named <code className="font-mono text-zinc-800 dark:text-zinc-200">DentalFlow Notion</code> with your Internal Integration Secret.</li>
            <li>Add <strong>Google Gemini(PaLM) Api</strong> named <code className="font-mono text-zinc-800 dark:text-zinc-200">DentalFlow Gemini</code> with your Gemini API key.</li>
          </ol>
        </section>

        {/* 2. Notion */}
        <section id="notion" className="scroll-mt-6 space-y-4">
          <h2 className="text-lg font-semibold tracking-tight">
            2. Connect Notion &amp; Create All 4 Databases
          </h2>
          <ol className="list-decimal space-y-1.5 pl-5 text-sm text-zinc-600 dark:text-zinc-400">
            <li>
              Visit <code className="font-mono text-zinc-800 dark:text-zinc-200">https://www.notion.so/profile/integrations</code>{" "}
              and create an internal integration named <strong>DentalFlow</strong> with Read, Update, and Insert content capabilities.
            </li>
            <li>Create a parent Notion page named <strong>DentalFlow Operations</strong>.</li>
            <li>
              Click <strong>••• → Connections → Connect to → DentalFlow</strong> on that page. Child databases inherit this connection automatically.
            </li>
            <li>Run the zero-dependency bootstrap script below (prompts securely with hidden input, creates <strong>Inquiries</strong>, <strong>Error Log</strong>, <strong>Weekly Reports</strong>, and <strong>Research Records</strong>, and prints all 4 database IDs):</li>
          </ol>
          <CopyCodeBlock title="PowerShell / Terminal" code={NOTION_BOOTSTRAP_CMD} />
        </section>

        {/* 3. Import Workflows */}
        <section id="workflows" className="scroll-mt-6 space-y-4">
          <h2 className="text-lg font-semibold tracking-tight">3. Import &amp; Wire n8n Workflows</h2>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Exported workflow JSONs contain zero credentials. For each file below, open{" "}
            <strong>Workflows → Create workflow → ••• → Import JSON</strong>, attach your credentials,
            choose <strong>Gemini 3.6 Flash</strong> on Gemini nodes, and select the matching Notion database.
          </p>
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-zinc-200 bg-zinc-50 font-mono text-[11px] uppercase text-zinc-500 dark:border-white/[0.08] dark:bg-white/[0.02]">
                  <tr>
                    <th className="px-4 py-3">Workflow</th>
                    <th className="px-4 py-3">File</th>
                    <th className="px-4 py-3">Bind To</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-white/[0.06]">
                  {WORKFLOWS.map((w) => (
                    <tr key={w.file} className="t-row hover:bg-zinc-50 dark:hover:bg-white/[0.02]">
                      <td className="px-4 py-3 font-medium whitespace-nowrap">{w.name}</td>
                      <td className="px-4 py-3 font-mono text-xs text-zinc-500">{w.file}</td>
                      <td className="px-4 py-3 text-xs text-zinc-600 dark:text-zinc-400">{w.nodes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="text-xs text-zinc-500">
            Publish <strong>DentalFlow - Error Handler</strong> first, then select it under{" "}
            <strong>••• → Settings → Error Workflow</strong> in L2 Trust, L3 Weekly Report, and L4 Research.
          </p>
        </section>

        {/* 4. Dashboard .env */}
        <section id="dashboard-env" className="scroll-mt-6 space-y-4">
          <h2 className="text-lg font-semibold tracking-tight">
            4. Connect the Dashboard to Live Notion
          </h2>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Without <code className="font-mono text-zinc-800 dark:text-zinc-200">dashboard/.env.local</code>,
            the dashboard safely displays explicitly labelled demo fixtures. Copy the template and
            paste your Notion secret plus the 4 database IDs printed by{" "}
            <code className="font-mono text-zinc-800 dark:text-zinc-200">setup_notion.py</code>.
          </p>
          <CopyCodeBlock title="Create dashboard/.env.local" code={DASHBOARD_ENV_CMD} />
          <CopyCodeBlock title="Build & run in production mode" code={DASHBOARD_START_CMD} />
          <p className="text-xs text-zinc-500">
            Open <code className="font-mono text-zinc-700 dark:text-zinc-300">http://localhost:3000</code>{" "}
            (landing page) or <code className="font-mono text-zinc-700 dark:text-zinc-300">http://localhost:3000/dashboard</code>.
            For fast page transitions, prefer <code className="font-mono">npm run build &amp;&amp; npm run start</code> over <code className="font-mono">npm run dev</code>.
          </p>
        </section>

        {/* 5. External Forms */}
        <section id="external-forms" className="scroll-mt-6 space-y-4">
          <h2 className="text-lg font-semibold tracking-tight">
            5. Connect Any External Web Form (<code className="font-mono">POST /api/intake</code>)
          </h2>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Works with OnePage, Webflow, Tally, custom HTML, or React forms. Required JSON fields:{" "}
            <code className="font-mono">name</code> (2–120 chars),{" "}
            <code className="font-mono">email</code>, and{" "}
            <code className="font-mono">message</code> (5–3000 chars). Optional:{" "}
            <code className="font-mono">website</code>, <code className="font-mono">company</code>,{" "}
            <code className="font-mono">source</code>.
          </p>
          <CopyCodeBlock title="cURL" code={CURL_INTAKE} />
          <CopyCodeBlock title="JavaScript fetch (server or proxy)" code={FETCH_SNIPPET} />
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-zinc-200 bg-zinc-50 font-mono text-[11px] uppercase text-zinc-500 dark:border-white/[0.08] dark:bg-white/[0.02]">
                  <tr>
                    <th className="px-4 py-2.5">Status</th>
                    <th className="px-4 py-2.5">Meaning</th>
                    <th className="px-4 py-2.5">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-white/[0.06]">
                  {RESPONSE_CODES.map((r) => (
                    <tr key={r.code}>
                      <td className="px-4 py-2.5 font-mono text-xs text-[#00e599]">{r.code}</td>
                      <td className="px-4 py-2.5 font-medium whitespace-nowrap">{r.label}</td>
                      <td className="px-4 py-2.5 text-xs text-zinc-600 dark:text-zinc-400">{r.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 6. Troubleshooting */}
        <section id="troubleshooting" className="scroll-mt-6 space-y-4">
          <h2 className="text-lg font-semibold tracking-tight">6. Troubleshooting</h2>
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-zinc-200 bg-zinc-50 font-mono text-[11px] uppercase text-zinc-500 dark:border-white/[0.08] dark:bg-white/[0.02]">
                  <tr>
                    <th className="px-4 py-3">Symptom</th>
                    <th className="px-4 py-3">Fix</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-white/[0.06]">
                  {TROUBLESHOOTING.map((t) => (
                    <tr key={t.issue}>
                      <td className="px-4 py-3 font-mono text-xs text-rose-700 dark:text-rose-300">{t.issue}</td>
                      <td className="px-4 py-3 text-xs text-zinc-600 dark:text-zinc-400">{t.fix}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
