import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <div className="py-20 sm:py-28">
      <Container className="max-w-2xl text-center">
        <p className="font-mono text-xs font-semibold tracking-[0.2em] text-terracotta uppercase">
          404 · Page Not Found
        </p>
        <h1 className="mt-4 font-editorial text-4xl font-medium text-brown sm:text-5xl">
          This Page Could Not Be Located
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
          The route you requested may have moved or is not currently published. Return to our
          commercial catalogues or open a trade quotation enquiry.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-sm bg-brown px-5 py-3 text-sm font-medium text-ivory hover:bg-terracotta"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return Home</span>
          </Link>
          <Link
            href="/products"
            className="rounded-sm border border-hairline px-5 py-3 text-sm font-medium text-brown hover:bg-sand"
          >
            Browse Products
          </Link>
        </div>
      </Container>
    </div>
  );
}
