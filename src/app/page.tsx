import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ValidatorWorkspace } from "@/components/validator/ValidatorWorkspace";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Header />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-5 sm:px-6 sm:py-8 lg:px-8">
        <section className="mb-5 sm:mb-6">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Validate company identifiers with{" "}
            <span className="text-blue-600">clarity.</span>
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Batch-check Indian Corporate Identification Numbers (CIN) and
            Limited Liability Partnership Identification Numbers (LLPIN) for
            structural compliance, state and ownership classification, and
            export-ready audit reporting.
          </p>
        </section>

        <ValidatorWorkspace />
      </main>

      <Footer />
    </div>
  );
}
