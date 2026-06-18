import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
      <h2 className="text-2xl font-semibold text-slate-950">Page not found</h2>
      <p className="mt-3 text-slate-600">
        The page you requested does not exist.
      </p>
      <Link
        to="/"
        className="mt-5 inline-flex rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"
      >
        Return to dataset discovery
      </Link>
    </div>
  );
}
