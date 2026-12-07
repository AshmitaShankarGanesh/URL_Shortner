import { useState } from 'react';
import { getApiErrorMessage, shortenUrl } from './services/api.js';
import Dashboard from './components/Dashboard.jsx';
import Features from './components/Features.jsx';
import Footer from './components/Footer.jsx';
import Hero from './components/Hero.jsx';
import Navbar from './components/Navbar.jsx';
import UrlResult from './components/UrlResult.jsx';

const HISTORY_STORAGE_KEY = 'linkly-url-history';

function isHttpUrl(value) {
  try {
    return ['http:', 'https:'].includes(new URL(value).protocol);
  } catch {
    return false;
  }
}

function isHistoryEntry(entry) {
  return (
    entry &&
    typeof entry.id === 'string' &&
    typeof entry.originalUrl === 'string' &&
    typeof entry.shortUrl === 'string' &&
    typeof entry.createdAt === 'string' &&
    isHttpUrl(entry.originalUrl) &&
    isHttpUrl(entry.shortUrl)
  );
}

function readHistory() {
  try {
    const storedHistory = window.localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!storedHistory) {
      return { history: [], error: null };
    }

    const parsedHistory = JSON.parse(storedHistory);
    if (!Array.isArray(parsedHistory)) {
      throw new Error('Stored link history is not a list.');
    }

    return {
      history: parsedHistory.filter(isHistoryEntry),
      error: null,
    };
  } catch (error) {
    console.error('Unable to read Shortlet browser history:', error);
    return {
      history: [],
      error: 'Saved browser history could not be read. New links will still work.',
    };
  }
}

function App() {
  const [initialHistory] = useState(readHistory);
  const [history, setHistory] = useState(initialHistory.history);
  const [storageError, setStorageError] = useState(initialHistory.error);
  const [latestResult, setLatestResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [requestError, setRequestError] = useState('');
  const [notice, setNotice] = useState('');
  const [noticeIsError, setNoticeIsError] = useState(false);

  async function handleShorten(originalUrl) {
    setLoading(true);
    setRequestError('');
    setNotice('');

    try {
      const shortUrl = await shortenUrl(originalUrl);
      const parsedShortUrl = new URL(shortUrl);
      if (!['http:', 'https:'].includes(parsedShortUrl.protocol)) {
        throw new Error('The URL service returned an invalid short link.');
      }

      const entry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
        originalUrl,
        shortUrl,
        createdAt: new Date().toISOString(),
      };
      const updatedHistory = [entry, ...history];

      setHistory(updatedHistory);
      setLatestResult(entry);
      setNotice('Your link is ready to share.');
      setNoticeIsError(false);

      try {
        window.localStorage.setItem(
          HISTORY_STORAGE_KEY,
          JSON.stringify(updatedHistory),
        );
        setStorageError(null);
      } catch (error) {
        console.error('Unable to save Shortlet browser history:', error);
        setStorageError(
          'This link is ready, but could not be saved to browser history.',
        );
      }
    } catch (error) {
      console.error('Unable to shorten URL:', error);
      const message =
        error instanceof TypeError
          ? 'The URL service returned an invalid short link.'
          : error.message?.includes('invalid short link')
            ? error.message
            : getApiErrorMessage(error);
      setRequestError(message);
      setNotice(message);
      setNoticeIsError(true);
    } finally {
      setLoading(false);
    }
  }

  async function handleCopy(url) {
    try {
      await navigator.clipboard.writeText(url);
      setNotice('Link copied to your clipboard.');
      setNoticeIsError(false);
      return true;
    } catch (error) {
      console.error('Unable to copy link to clipboard:', error);
      setNotice('Could not access your clipboard. Copy the link manually.');
      setNoticeIsError(true);
      return false;
    }
  }

  return (
    <div className="min-h-screen overflow-hidden bg-[#f8f9fc] text-ink">
      <Navbar />
      <main>
        <Hero
          onShorten={handleShorten}
          loading={loading}
          error={requestError}
          result={
            latestResult && (
              <UrlResult result={latestResult} onCopy={handleCopy} />
            )
          }
        />
        <Dashboard
          history={history}
          storageError={storageError}
          onCopy={handleCopy}
        />
        <Features />
      </main>
      <Footer />
      {notice && (
        <div
          aria-live="polite"
          className={`fixed bottom-5 right-5 z-50 flex max-w-[calc(100%-2.5rem)] items-center gap-2 rounded-xl border px-4 py-3 text-sm shadow-lg ${
            noticeIsError
              ? 'border-rose-200 bg-white text-rose-700'
              : 'border-slate-200 bg-white text-ink'
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full ${
              noticeIsError ? 'bg-rose-500' : 'bg-emerald-500'
            }`}
          />
          {notice}
          <button
            aria-label="Dismiss notification"
            className="ml-2 text-muted transition hover:text-ink"
            onClick={() => setNotice('')}
            type="button"
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
