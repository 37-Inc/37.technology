import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { FaApple, FaGooglePlay } from "react-icons/fa";
import { faxit } from "@/data/projects/faxit";
import { InvitationClient } from "./InvitationClient";

const title = "A little credit. An easier fax.";
export function Invitation({ staging = false }: { staging?: boolean }) {
  return (
    <article className="mx-auto max-w-2xl [letter-spacing:0]">
      {staging ? (
        <aside className="mb-6 border-l-4 border-[#a63023] bg-[#fff0ed] p-4 text-[#7c2017]">
          <strong>Staging invitation. Test credits only.</strong>
          <p className="mt-2 text-sm leading-relaxed">
            Use the staging Fax It build. This code works only in staging.
            You cannot claim it in the public app.
          </p>
        </aside>
      ) : null}
      <header className="border-b border-hairline pb-5">
        <Link
          href="/faxit"
          className="inline-flex items-center gap-4 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174b9f]"
        >
          <Image
            src={faxit.hero}
            alt=""
            width={64}
            height={64}
            unoptimized
            className="size-16 rounded-lg border border-hairline"
          />
          <h1 className="font-serif text-4xl text-ink">Fax It</h1>
        </Link>
        <p className="mt-4 font-serif text-2xl text-ink">
          {staging ? "Test a Fax It invitation." : title}
        </p>
        <p className="mt-3 max-w-lg leading-relaxed text-muted">
          Sign in to Fax It with Google or Apple. Check the credit offer in
          the app before you claim it. No purchase needed.
        </p>
      </header>

      <Suspense
        fallback={
          <p className="py-8 text-muted">
            {staging ? "Use the staging build to confirm the test offer." : "Open this invitation in Fax It to confirm the offer."}
          </p>
        }
      >
        <InvitationClient staging={staging} />
      </Suspense>

      <section className="border-t border-hairline pt-5" aria-labelledby="install-heading">
        <h2 id="install-heading" className="font-serif text-2xl text-ink">
          {staging ? "Use the staging build" : "New to Fax It?"}
        </h2>
        {!staging && (
          <div className="mt-4 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
            {faxit.platforms.map(({ kind, url, label }) => {
              if (kind !== "app-store" && kind !== "google-play") return null;
              const Icon = kind === "app-store" ? FaApple : FaGooglePlay;
              return (
                <a
                  key={kind}
                  href={url}
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-ink px-2 py-3 sm:px-5 text-sm font-semibold text-surface hover:bg-[#3b3934] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174b9f]"
                >
                  <Icon aria-hidden className="size-4 shrink-0" />
                  {label}
                </a>
              );
            })}
          </div>
        )}
        <p className="mt-3 leading-relaxed text-muted">
          {staging
            ? "Install the staging build, then reopen this test invitation or copy its code into Account."
            : "Save the code first. Install Fax It, then reopen this invitation or enter its code in Account."}
        </p>
        <p className="mt-5 leading-relaxed text-muted">
          To enter a code manually, open Account, choose <strong>Have an invitation code?</strong> and
          confirm the offer. If you don&apos;t see that option, {staging ? "update the staging build" : "update Fax It"} and try again.
        </p>
      </section>
    </article>
  );
}
