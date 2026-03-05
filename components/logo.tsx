import Image from "next/image"

interface LogoProps {
  className?: string
}

export function Logo({ className }: LogoProps) {
  return (
    <Image
      src="/resultprep-logo.png"
      alt="ResultPrep Logo"
      width={160}
      height={40}
      className={`h-auto w-auto max-h-8 sm:max-h-10 lg:max-h-12 ${className || ""}`}
      priority
    />
  )
}
