import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Badge from '../components/Badge';
import { createDataset, getSectors } from '../lib/api';

const formatOptions = ['CSV', 'XLSX', 'JSON', 'API', 'PDF', 'GeoJSON'];
const updateOptions = ['Daily', 'Monthly', 'Quarterly', 'Annual', 'Seasonal', 'One-time'];
const coverageOptions = ['Village', 'Block', 'District', 'Division', 'State'];
const classificationOptions = ['Public', 'Restricted', 'Confidential'];
const datasetIdPattern = /^UP-[A-Z]{3}-\d{3}$/;

const initialForm = {
  id: '',
  title: '',
  department: '',
  sector: '',
  formats: [],
  update_frequency: '',
  coverage: '',
  description: '',
  classification: '',
  tags: '',
};

export default function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [sectors, setSectors] = useState([]);
  const [loadingSectors, setLoadingSectors] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState([]);

  useEffect(() => {
    getSectors()
      .then((response) => setSectors(response.data))
      .catch(() => setSectors([]))
      .finally(() => setLoadingSectors(false));
  }, []);

  function updateField(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
    setError('');
    setFieldErrors([]);
  }

  function toggleFormat(format) {
    setForm((current) => {
      const nextFormats = current.formats.includes(format)
        ? current.formats.filter((item) => item !== format)
        : [...current.formats, format];
      return { ...current, formats: nextFormats };
    });
    setError('');
    setFieldErrors([]);
  }

  function handleReset() {
    setForm(initialForm);
    setError('');
    setFieldErrors([]);
  }

  function validate() {
    const missing = [];
    const invalid = [];
    const datasetId = form.id.trim();

    if (datasetId && !datasetIdPattern.test(datasetId)) {
      invalid.push('id');
    }

    if (!form.title.trim()) missing.push('title');
    if (!form.department.trim()) missing.push('department');
    if (!form.sector.trim()) missing.push('sector');
    if (form.formats.length === 0) missing.push('formats');
    if (!form.update_frequency.trim()) missing.push('update_frequency');
    if (!form.coverage.trim()) missing.push('coverage');
    if (!form.description.trim()) missing.push('description');
    if (!form.classification.trim()) missing.push('classification');

    const nextFieldErrors = [...missing, ...invalid];

    setFieldErrors(nextFieldErrors);
    if (nextFieldErrors.length > 0) {
      if (invalid.length > 0 && missing.length === 0) {
        setError('Please enter a valid dataset ID or leave it blank.');
      } else {
        setError('Please complete the required fields before submitting.');
      }
      return false;
    }
    return true;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!validate()) {
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const datasetId = form.id.trim();

      const response = await createDataset({
        ...(datasetId ? { id: datasetId } : {}),
        title: form.title,
        department: form.department,
        sector: form.sector,
        formats: form.formats,
        update_frequency: form.update_frequency,
        coverage: form.coverage,
        description: form.description,
        classification: form.classification,
        tags: form.tags
          .split(',')
          .map((tag) => tag.trim())
          .filter(Boolean),
      });

      setFieldErrors([]);

      window.setTimeout(() => {
        const addAnotherEntry = window.confirm(
          `${response.data.title} has been submitted for review. Would you like to reset the form and add another entry?`,
        );

        if (addAnotherEntry) {
          handleReset();
          return;
        }

        navigate('/');
      }, 0);
    } catch (requestError) {
      setError(requestError.message || 'Unable to submit the dataset.');
      setFieldErrors(requestError.payload?.errors || []);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8">
        <div className="max-w-3xl space-y-4">
          <Badge tone="teal">Department registration form</Badge>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Register a new dataset for review
          </h2>
          <p className="max-w-2xl text-base leading-7 text-slate-600">
            Keep the language simple and fill in each field clearly so the registry team can review
            the entry quickly.
          </p>
        </div>
      </section>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-soft"
      >
        <div className="grid gap-5 md:grid-cols-2">
          <label className="space-y-2 text-sm font-medium text-slate-700">
            <div className="flex flex-wrap items-baseline gap-2">
              <span>Dataset ID</span>
              <span className="text-xs font-normal text-slate-500">
                Optional. Leave blank to auto-generate, or use format like "UP-ABC-001".
              </span>
            </div>
            <input
              value={form.id}
              onChange={(event) => updateField('id', event.target.value)}
              placeholder="UP-ABC-001"
              className={inputClass(fieldErrors.includes('id'))}
            />
          </label>
          <Field label="Title" required>
            <input
              value={form.title}
              onChange={(event) => updateField('title', event.target.value)}
              className={inputClass(fieldErrors.includes('title'))}
            />
          </Field>
          <Field label="Department" required>
            <input
              value={form.department}
              onChange={(event) => updateField('department', event.target.value)}
              className={inputClass(fieldErrors.includes('department'))}
            />
          </Field>
          <Field label="Sector" required>
            <select
              value={form.sector}
              onChange={(event) => updateField('sector', event.target.value)}
              className={inputClass(fieldErrors.includes('sector'))}
            >
              <option value="">{loadingSectors ? 'Loading sectors...' : 'Select a sector'}</option>
              {sectors.map((sector) => (
                <option key={sector} value={sector}>
                  {sector}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Update frequency" required>
            <select
              value={form.update_frequency}
              onChange={(event) => updateField('update_frequency', event.target.value)}
              className={inputClass(fieldErrors.includes('update_frequency'))}
            >
              <option value="">Select frequency</option>
              {updateOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Coverage level" required>
            <select
              value={form.coverage}
              onChange={(event) => updateField('coverage', event.target.value)}
              className={inputClass(fieldErrors.includes('coverage'))}
            >
              <option value="">Select coverage</option>
              {coverageOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Classification" required>
            <select
              value={form.classification}
              onChange={(event) => updateField('classification', event.target.value)}
              className={inputClass(fieldErrors.includes('classification'))}
            >
              <option value="">Select classification</option>
              {classificationOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <Field label="Data formats" required description="Select all formats that apply.">
          <div
            className={`grid gap-3 rounded-2xl border p-4 ${fieldErrors.includes('formats') ? 'border-rose-300 bg-rose-50/40' : 'border-slate-200 bg-slate-50/60'}`}
          >
            {formatOptions.map((format) => (
              <label
                key={format}
                className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm"
              >
                <input
                  type="checkbox"
                  checked={form.formats.includes(format)}
                  onChange={() => toggleFormat(format)}
                  className="h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-500"
                />
                <span>{format}</span>
              </label>
            ))}
          </div>
        </Field>

        <Field label="Description" required>
          <textarea
            value={form.description}
            onChange={(event) => updateField('description', event.target.value)}
            rows={5}
            className={inputClass(fieldErrors.includes('description'))}
          />
        </Field>

        <Field label="Tags" description="Optional. Separate tags with commas.">
          <input
            value={form.tags}
            onChange={(event) => updateField('tags', event.target.value)}
            placeholder="education, schools, enrollment"
            className={inputClass(false)}
          />
        </Field>

        {error ? (
          <p className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
            {error}
          </p>
        ) : null}

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="submit"
            disabled={submitting}
            className="rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:bg-slate-400"
          >
            {submitting ? 'Submitting...' : 'Submit dataset'}
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({ label, required = false, description, children }) {
  return (
    <label className="space-y-2 text-sm font-medium text-slate-700">
      <div className="flex items-center gap-2">
        <span>{label}</span>
        {required ? <span className="text-rose-600">*</span> : null}
      </div>
      {description ? <p className="text-xs font-normal text-slate-500">{description}</p> : null}
      {children}
    </label>
  );
}

function inputClass(hasError) {
  return `w-full rounded-xl border bg-white px-4 py-2.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-500 ${hasError ? 'border-rose-300 ring-2 ring-rose-100' : 'border-slate-300'}`;
}
