import { PiTShirt } from "react-icons/pi";
import { cn } from "@/lib/utils";

export function Placeholder({ className }: { className?: string }) {
  return (
    <div className={cn("placeholder", className)} aria-hidden="true">
      <PiTShirt className="placeholder-icon" />
    </div>
  );
}
