import { useEffect, useMemo, useState } from 'react';
import DatasetCard from '../components/DatasetCard';
import EmptyState from '../components/EmptyState';
import FilterBar from '../components/FilterBar';
import Badge from '../components/Badge';
import { getDatasets, getSectors } from '../lib/api';

const classificationOptions = ['Public', 'Restricted', 'Confidential'];

export default function DiscoveryPage() {
  const [datasets, setDatasets] = useState([]);
  const [sectors, setSectors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    search: '',
    sector: '',
    classification: '',
  });
  const [debouncedSearch, setDebouncedSearch] = useState('');

  useEffect(() => {
    getSectors()
      .then((response) => setSectors(response.data))
      .catch(() => setSectors([]));
  }, []);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setDebouncedSearch(filters.search);
    }, 400);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [filters.search]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');

    getDatasets({
      ...filters,
      search: debouncedSearch,
    })
      .then((response) => {
        if (!active) return;
        setDatasets(response.data);
      })
      .catch((requestError) => {
        if (!active) return;
        setError(requestError.message || 'Unable to load datasets.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [filters.sector, filters.classification, debouncedSearch]);

  const total = useMemo(() => datasets.length, [datasets]);

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8">
        <div className="max-w-3xl space-y-4">
          <Badge tone="teal">Public discovery portal</Badge>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Search datasets registered by Uttar Pradesh departments
          </h2>
          <p className="max-w-2xl text-base leading-7 text-slate-600">
            Use simple filters to find datasets by sector or classification, then open a record to
            see its full metadata.
          </p>
        </div>
      </section>

      <FilterBar
        sectors={sectors}
        classifications={classificationOptions}
        filters={filters}
        onChange={(key, value) => setFilters((current) => ({ ...current, [key]: value }))}
        onReset={() => setFilters({ search: '', sector: '', classification: '' })}
      />

      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-slate-600">
          {loading
            ? 'Loading datasets...'
            : `${total} dataset${total === 1 ? '' : 's'} matched your filters`}
        </p>
      </div>

      {error ? (
        <EmptyState title="Unable to load datasets" description={error} />
      ) : loading ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-64 animate-pulse rounded-2xl border border-slate-200 bg-white"
            />
          ))}
        </div>
      ) : datasets.length === 0 ? (
        <EmptyState
          title="No datasets found"
          description={
            filters.sector || filters.classification || filters.search
              ? 'Try clearing filters or using a different search term.'
              : 'No datasets are currently registered.'
          }
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {datasets.map((dataset) => (
            <DatasetCard key={dataset.id} dataset={dataset} />
          ))}
        </div>
      )}
    </div>
  );
}
