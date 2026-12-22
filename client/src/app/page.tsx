import { BookOpenCheck } from "lucide-react";

export default function Home() {
  return (
    <main className="flex min-h-dvh items-center justify-center px-4 py-12">
      <section
        aria-labelledby="welcome-title"
        className="w-full max-w-lg rounded-2xl border bg-card p-7 shadow-sm sm:p-10"
      >
        <div className="mb-8 flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <BookOpenCheck aria-hidden="true" size={22} />
          </span>
          <span className="text-lg font-semibold tracking-tight">
            Dhokaner Khata
          </span>
        </div>
        <p className="mb-3 text-sm font-medium text-primary">
          সহজ হিসাব, নিশ্চিন্ত ব্যবসা
        </p>
        <h1
          id="welcome-title"
          className="text-3xl font-semibold tracking-tight sm:text-4xl"
        >
          Business management, made simple.
        </h1>
        <p className="mt-4 leading-7 text-muted-foreground">
          We’re building a secure foundation for independent businesses in
          Bangladesh. Business features will be added in the next phase.
        </p>
        <p className="mt-8 border-t pt-5 text-sm text-muted-foreground">
          Phase 1 <span aria-hidden="true">·</span> Application foundation
        </p>
      </section>
    </main>
  );
}
