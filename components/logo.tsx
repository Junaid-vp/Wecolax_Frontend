import Image from "next/image";

export function Logo({ className }: { className?: string }) {
  return (
    <>
      <Image
        src="/logos/logo-light-v2.png"
        alt="Logo"
        width={80}
        height={80}
        priority
        className={`object-contain dark:hidden block ${className || ""}`}
      />
      <Image
        src="/logos/logo-dark-v2.png"
        alt="Logo"
        width={80}
        height={80}
        priority
        className={`object-contain hidden dark:block ${className || ""}`}
      />
    </>
  );
}
