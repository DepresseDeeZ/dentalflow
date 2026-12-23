import {
  AlertTriangle,
  Code2,
  Database,
  GitBranch,
  Globe,
  LayoutDashboard,
  Mail,
} from "lucide-react";

export type ServiceBrand =
  | "n8n"
  | "gemini"
  | "notion"
  | "clickup"
  | "mail"
  | "code"
  | "gate"
  | "error"
  | "globe"
  | "cache"
  | "console";

export function NotionIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M4.5 4.2L15.8 3.2L19.5 5.8V19.6L8.2 20.6L4.5 17.8V4.2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M8.8 16.4V8.6L14.8 16.2V8.4"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function GeminiIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 2C12.7 7.6 16.4 11.3 22 12C16.4 12.7 12.7 16.4 12 22C11.3 16.4 7.6 12.7 2 12C7.6 11.3 11.3 7.6 12 2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function N8nIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="5" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="19" cy="6.5" r="2.5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="19" cy="17.5" r="2.5" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M7.5 12H11.5C13 12 13.5 6.5 16.5 6.5M11.5 12C13 12 13.5 17.5 16.5 17.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ClickUpIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M5 13.5L12 7.5L19 13.5"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.5 17.2C8.1 19 9.9 19.8 12 19.8C14.1 19.8 15.9 19 17.5 17.2"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ServiceIcon({
  brand,
  className = "h-4 w-4",
}: {
  brand: ServiceBrand;
  className?: string;
}) {
  switch (brand) {
    case "notion":
      return <NotionIcon className={className} />;
    case "gemini":
      return <GeminiIcon className={className} />;
    case "n8n":
      return <N8nIcon className={className} />;
    case "clickup":
      return <ClickUpIcon className={className} />;
    case "mail":
      return <Mail className={className} />;
    case "code":
      return <Code2 className={className} />;
    case "gate":
      return <GitBranch className={className} />;
    case "error":
      return <AlertTriangle className={className} />;
    case "globe":
      return <Globe className={className} />;
    case "cache":
      return <Database className={className} />;
    case "console":
      return <LayoutDashboard className={className} />;
  }
}
