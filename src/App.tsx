import { useMemo, useState } from 'react';
import { ArrowUpRight, Check, Copy, Search, X } from 'lucide-react';
import { SUBDOMAIN_SITES, SubdomainSite } from './data/subdomains';

export default function App() {
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredSites = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return SUBDOMAIN_SITES;
    return SUBDOMAIN_SITES.filter(
      (site) =>
        site.name.toLowerCase().includes(trimmed) ||
        site.host.toLowerCase().includes(trimmed) ||
        site.description.toLowerCase().includes(trimmed)
    );
  }, [query]);

  const handleCopy = async (site: SubdomainSite) => {
    try {
      await navigator.clipboard.writeText(site.url);
      setCopiedId(site.id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === site.id ? null : current));
      }, 1600);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0C0E] text-[#EAECEF]">
      <main className="flex-1 w-full max-w-3xl mx-auto px-6 py-16 sm:py-24">
        <header className="space-y-6 pb-8">
          <div className="space-y-2">
            <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Linceo.club
            </h1>
            <p className="text-sm text-[#8B929E]">
              Directory of sites hosted under <span className="font-mono text-[#C4C9D4]">linceo.club</span>.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs font-mono tabular-nums text-[#8B929E]">
              {filteredSites.length} of {SUBDOMAIN_SITES.length} sites
            </p>

            <div className="relative w-full sm:w-64">
              <Search
                className="w-3.5 h-3.5 text-[#8B929E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter sites..."
                aria-label="Filter listed sites"
                className="w-full min-h-[40px] pl-8 pr-8 py-1.5 text-xs text-white placeholder:text-[#6B7280] bg-[#111317] border border-white/10 rounded-md focus:outline-none focus:border-[#E5A93C] transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear filter"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#8B929E] hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </header>

        <section aria-label="Site directory">
          {filteredSites.length === 0 ? (
            <div className="border-y border-white/8 py-12 text-center space-y-3">
              <p className="text-sm text-[#8B929E]">No listed sites match &ldquo;{query}&rdquo;.</p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="inline-flex items-center justify-center min-h-[40px] px-4 py-1.5 text-xs font-medium text-white bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 rounded-md transition-colors"
              >
                Reset filter
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-white/8 border-y border-white/8">
              {filteredSites.map((site) => {
                const isCopied = copiedId === site.id;
                return (
                  <li
                    key={site.id}
                    className="group flex items-center justify-between gap-4 py-4 transition-colors hover:bg-white/[0.02] -mx-3 px-3 rounded-md"
                  >
                    <a
                      href={site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5 sm:gap-6 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5A93C] rounded-sm"
                    >
                      <div className="flex items-baseline gap-3 min-w-0">
                        <span className="font-mono tabular-nums text-xs text-[#6B7280] shrink-0">
                          {site.index}
                        </span>
                        <div className="min-w-0">
                          <span className="font-display text-base font-medium text-white group-hover:text-[#E5A93C] transition-colors">
                            {site.name}
                          </span>
                          <p className="text-sm text-[#8B929E] truncate sm:whitespace-normal">
                            {site.description}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 pl-6 sm:pl-0 shrink-0">
                        <span className="font-mono text-xs text-[#9CA3AF] group-hover:text-white transition-colors">
                          {site.host}
                        </span>
                        <ArrowUpRight
                          className="w-3.5 h-3.5 text-[#6B7280] group-hover:text-[#E5A93C] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </div>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopy(site)}
                      aria-label={`Copy URL for ${site.name}`}
                      className="inline-flex items-center justify-center min-h-[40px] min-w-[40px] px-2.5 text-xs text-[#8B929E] hover:text-white border border-transparent hover:border-white/10 hover:bg-white/[0.04] rounded-md transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5A93C]"
                    >
                      {isCopied ? (
                        <Check className="w-3.5 h-3.5 text-[#E5A93C]" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </main>

      <footer className="w-full max-w-3xl mx-auto px-6 py-8 text-xs text-[#6B7280]">
        © 2026 Linceo.club
      </footer>
    </div>
  );
}
