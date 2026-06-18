import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Badge from "../components/Badge";
import EmptyState from "../components/EmptyState";
import { getDataset } from "../lib/api";

function tone(value) {
  if (value === "Public") return "green";
  if (value === "Restricted") return "amber";
  if (value === "Confidential") return "red";
  return "neutral";
}

export default function DatasetDetailPage() {
  const { id } = useParams();
  const [dataset, setDataset] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    getDataset(id)
      .then((response) => {
        if (!active) return;
        setDataset(response);
      })
      .catch((requestError) => {
        if (!active) return;
        setError(requestError.message || "Dataset could not be loaded.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="h-80 animate-pulse rounded-3xl border border-slate-200 bg-white" />
    );
  }

  if (error) {
    return <EmptyState title="Dataset not found" description={error} />;
  }

  return (
    <div className="space-y-6">
      <div>
        <Link
          to="/"
          className="text-sm font-medium text-teal-700 hover:text-teal-800"
        >
          ← Back to search results
        </Link>
      </div>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              {dataset.id}
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">
              {dataset.title}
            </h2>
            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
              {dataset.description}
            </p>
          </div>
          <Badge tone={tone(dataset.classification)}>
            {dataset.classification}
          </Badge>
        </div>

        <dl className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {[
            ["Department", dataset.department],
            ["Sector", dataset.sector],
            ["Formats", dataset.formats?.join(", ")],
            ["Update frequency", dataset.update_frequency],
            ["Last updated", dataset.last_updated],
            ["Coverage level", dataset.coverage],
            [
              "Record count",
              dataset.record_count?.toLocaleString?.() ?? dataset.record_count,
            ],
            ["Status", dataset.status],
            ["Tags", dataset.tags?.join(", ") || "None"],
          ].map(([label, value]) => (
            <div
              key={label}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
            >
              <dt className="text-sm text-slate-500">{label}</dt>
              <dd className="mt-1 text-sm font-medium text-slate-900">
                {value || "Not provided"}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 flex flex-wrap gap-2">
          {dataset.formats?.map((format) => (
            <Badge key={format}>{format}</Badge>
          ))}
        </div>
      </section>
    </div>
  );
}
