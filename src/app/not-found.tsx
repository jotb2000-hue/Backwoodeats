import Link from "next/link";
import { Home, UtensilsCrossed } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="relative grid min-h-[80svh] place-items-center overflow-hidden px-6 pt-20 text-center">
      <div className="absolute inset-0 -z-10 bg-char-grain" />
      <div>
        <p className="font-display text-7xl font-extrabold text-gradient sm:text-9xl">
          404
        </p>
        <h1 className="mt-4 font-display text-2xl font-bold sm:text-3xl">
          This plate&apos;s not on the menu
        </h1>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">
          The page you&apos;re looking for has wandered off. Let&apos;s get you
          back to the good stuff.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/" className={buttonVariants({ variant: "primary", size: "lg" })}>
            <Home className="h-5 w-5" /> Back home
          </Link>
          <Link href="/menu" className={buttonVariants({ variant: "outline", size: "lg" })}>
            <UtensilsCrossed className="h-5 w-5" /> View menu
          </Link>
        </div>
      </div>
    </section>
  );
}
