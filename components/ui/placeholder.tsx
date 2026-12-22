import { cn } from "@/lib/utils";

export function Placeholder({ className }: { className?: string }) {
  return (
    <div className={cn("placeholder", className)} aria-hidden="true">
      <svg
        className="placeholder-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      >
        <path d="M8 3 3 6l2 5 2-1v11h10V10l2 1 2-5-5-3c-1 3-7 3-8 0Z" />
      </svg>
    </div>
  );
}
