import { Link } from "react-router-dom";
import Badge from "./Badge";

function classificationTone(value) {
  if (value === "Public") return "green";
  if (value === "Restricted") return "amber";
  if (value === "Confidential") return "red";
  return "neutral";
}

function statusTone(value) {
  if (value === "Registered") return "green";
  if (value === "Pending Review") return "amber";
  return "neutral";
}

export default function DatasetCard({ dataset }) {
  return (
    <Link
      to={`/datasets/${dataset.id}`}
      className="group block rounded-2xl border border-slate-200 bg-white p-5 shadow-soft transition hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-lg"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
            {dataset.id}
          </p>
          <h3 className="mt-2 text-lg font-semibold leading-7 text-slate-950 group-hover:text-teal-800">
            {dataset.title}
          </h3>
        </div>
        <Badge tone={classificationTone(dataset.classification)}>
          {dataset.classification}
        </Badge>
      </div>

      <p className="mt-3 text-sm leading-6 text-slate-600">
        {dataset.description}
      </p>

      <dl className="mt-4 grid grid-cols-1 gap-3 text-sm text-slate-700 sm:grid-cols-2">
        <div>
          <dt className="text-slate-500">Department</dt>
          <dd className="font-medium">{dataset.department}</dd>
        </div>
        <div>
          <dt className="text-slate-500">Sector</dt>
          <dd className="font-medium">{dataset.sector}</dd>
        </div>
        <div>
          <dt className="text-slate-500">Last updated</dt>
          <dd className="font-medium">{dataset.last_updated}</dd>
        </div>
        <div>
          <dt className="text-slate-500">Status</dt>
          <dd>
            <Badge tone={statusTone(dataset.status)}>{dataset.status}</Badge>
          </dd>
        </div>
      </dl>

      <div className="mt-4 flex flex-wrap gap-2">
        {dataset.formats.map((format) => (
          <Badge key={format}>{format}</Badge>
        ))}
      </div>
    </Link>
  );
}
