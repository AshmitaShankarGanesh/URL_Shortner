import { ArrowRight, LoaderCircle, Link2 } from 'lucide-react';
import { useState } from 'react';

function getValidationError(value) {
  if (!value) {
    return 'Enter a URL to get started.';
  }

  try {
    const parsedUrl = new URL(value);
    if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
      return 'Use a URL that starts with http:// or https://.';
    }
  } catch {
    return 'Enter a valid URL, including http:// or https://.';
  }

  return '';
}

function UrlForm({ onShorten, loading, error }) {
  const [value, setValue] = useState('');
  const [validationError, setValidationError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const url = value.trim();
    const validationMessage = getValidationError(url);
    setValidationError(validationMessage);

    if (!validationMessage) {
      onShorten(url);
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit}>
      <div className="flex flex-col gap-2 sm:flex-row">
        <label className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-4 transition focus-within:border-brand/50 focus-within:bg-white focus-within:ring-4 focus-within:ring-brand/10">
          <Link2 aria-hidden="true" className="shrink-0 text-muted" size={19} />
          <span className="sr-only">Long URL to shorten</span>
          <input
            aria-describedby={
              validationError || error ? 'url-form-error' : undefined
            }
            aria-invalid={Boolean(validationError || error)}
            autoComplete="url"
            className="h-[54px] min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-slate-400 sm:text-base"
            onChange={(event) => {
              setValue(event.target.value);
              setValidationError('');
            }}
            placeholder="Paste your long URL here..."
            type="text"
            value={value}
          />
        </label>
        <button
          className="inline-flex h-[54px] shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand to-[#5078ff] px-6 text-sm font-semibold text-white shadow-md shadow-brand/20 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand/25 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 sm:min-w-[172px]"
          disabled={loading}
          type="submit"
        >
          {loading ? (
            <>
              <LoaderCircle aria-hidden="true" className="animate-spin" size={18} />
              Shortening...
            </>
          ) : (
            <>
              Shorten URL
              <ArrowRight aria-hidden="true" size={17} />
            </>
          )}
        </button>
      </div>
      {(validationError || error) && (
        <p
          className="px-1 pt-2 text-left text-sm text-rose-600"
          id="url-form-error"
          role="alert"
        >
          {validationError || error}
        </p>
      )}
    </form>
  );
}

export default UrlForm;
