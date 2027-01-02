import Image from "next/image";
import { cn } from "@/lib/cn";

interface BrandMarkProps {
  readonly className?: string;
  readonly priority?: boolean;
}

const BrandMark = ({ className, priority = true }: BrandMarkProps) => (
  <span className={cn("inline-flex items-center", className)}>
    <Image
      src="/logo.png"
      alt="James Henderson"
      width={120}
      height={30}
      priority={priority}
      className="brand-logo-adaptive h-5 w-auto max-w-28 object-contain sm:h-6 sm:max-w-36"
    />
  </span>
);

export { BrandMark };
