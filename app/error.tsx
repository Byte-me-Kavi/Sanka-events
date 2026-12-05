"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="notfound">
      <p className="notfound-code">Oops</p>
      <h1>Something went wrong on our side.</h1>
      <p>Please try again. If it keeps happening, message SANKA on WhatsApp and we&apos;ll sort it out.</p>
      <div className="notfound-actions">
        <button type="button" className="btn btn--gold" onClick={reset}>
          Try again
        </button>
      </div>
    </main>
  );
}
