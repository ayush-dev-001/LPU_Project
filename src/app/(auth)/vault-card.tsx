import { cn } from "@/lib/utils";

export const authSubmitButtonClass =
  "h-12 w-full cursor-pointer rounded-xl bg-electric-deep text-on-color shadow-[0_12px_30px_-14px_rgb(77_141_255/0.8)] hover:bg-electric focus-visible:outline-electric motion-safe:transition-all motion-safe:duration-200 motion-safe:ease-out motion-safe:hover:-translate-y-0.5 motion-safe:hover:shadow-[0_14px_34px_-12px_rgb(77_141_255/0.55)]";

export function VaultCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "group relative w-full max-w-[420px] overflow-hidden border border-electric/20 shadow-soft backdrop-blur-md motion-safe:transition-[border-color,box-shadow] motion-safe:duration-300 motion-safe:ease-out hover:border-electric/40 hover:shadow-[0_28px_70px_-12px_rgb(77_141_255/0.22)]",
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(280px circle at 50% 0%, rgb(77 141 255 / 0.1), transparent 70%)",
        }}
      />
      {/* Top vault rim highlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-electric/60 to-transparent opacity-60 motion-safe:transition-opacity motion-safe:duration-300 group-hover:opacity-100"
      />
      <div className="relative">{children}</div>
    </div>
  );
}
