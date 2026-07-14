import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grid min-h-screen place-items-center bg-slate-950 px-4 text-center text-white">
      <div>
        <p className="text-sm font-bold uppercase text-orange-300">404</p>
        <h1 className="mt-3 text-4xl font-bold">Page not found</h1>
        <p className="mt-4 text-slate-300">
          The page you are looking for is unavailable.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex h-11 items-center rounded-md bg-orange-600 px-5 font-bold text-white hover:bg-orange-700"
        >
          Return Home
        </Link>
      </div>
    </section>
  );
}
