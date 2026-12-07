import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-svh flex-col justify-center py-24">
      <p className="data">404</p>
      <h1 className="h-display mt-4 max-w-[16ch]">This page is off course.</h1>
      <p className="lede mt-6 max-w-[46ch]">
        Nothing is here. It may have moved, or it may not exist yet, which happens a lot around a
        lab that is still being built.
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        <Link href="/" className="btn btn--primary">
          Back to the start
        </Link>
        <Link href="/projects" className="btn btn--quiet">
          See the projects
        </Link>
      </div>
      <p className="mt-12 text-[0.9375rem] text-dust">
        If a link from another site brought you here,{" "}
        <Link href="/contact" className="link">
          tell us where it came from
        </Link>
        .
      </p>
    </section>
  );
}
