import { CatalogModel } from "./js/CatalogModel.js";
import {
  useCatalogViewModel,
  useHashRoute,
  useProductDetailViewModel,
} from "./js/CatalogViewModel.js";

const peso = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
  maximumFractionDigits: 0,
});

function formatPeso(value) {
  return peso.format(Number(value));
}

function GuitarMark() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M45.5 7.5 57 4l3 3-3.5 11.5-5-5-15 15.1c2.9 7.8.2 16.4-6.7 20.3-7.8 4.4-17.7 1.7-22.1-6.1s-1.7-17.7 6.1-22.1c3.9-2.2 8.4-2.6 12.3-1.5l15-15 5.4 3.3Z" />
      <circle cx="19" cy="36" r="5.5" />
      <path d="m33 24 7 7M38 19l7 7" />
    </svg>
  );
}

function SiteHeader() {
  return (
    <header className="site-header">
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="header-inner">
        <a className="brand" href="#/" aria-label="ToneVault home">
          <span className="brand-mark"><GuitarMark /></span>
          <span>ToneVault</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#/">Home</a>
          <a href="#/browse">Browse</a>
        </nav>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <a className="brand footer-brand" href="#/">
          <span className="brand-mark"><GuitarMark /></span>
          <span>ToneVault</span>
        </a>
        <p>Distinctive instruments, clearly presented.</p>
      </div>
      <p className="footer-note">Academic storefront · Prices in Philippine pesos</p>
    </footer>
  );
}

function LoadingState({ message }) {
  return (
    <section className="state-panel" aria-live="polite" aria-busy="true">
      <span className="loading-line" aria-hidden="true" />
      <p className="eyebrow">Loading</p>
      <h2>{message}</h2>
      <p>We’re opening the vault. This will only take a moment.</p>
    </section>
  );
}

function ErrorState({ message, onRetry }) {
  return (
    <section className="state-panel error-panel" role="alert">
      <p className="eyebrow">Something went wrong</p>
      <h2>We couldn’t open the vault.</h2>
      <p>{message}</p>
      <button className="button button-primary" type="button" onClick={onRetry}>
        Retry
      </button>
    </section>
  );
}

function EmptyState({ query, onClear = null }) {
  return (
    <section className="state-panel">
      <p className="eyebrow">No matches</p>
      <h2>Nothing in the vault matched “{query || "all products"}”.</h2>
      <p>Try a model, brand, year, or finish with fewer words.</p>
      {onClear ? (
        <button className="button button-secondary" type="button" onClick={onClear}>Clear search</button>
      ) : (
        <a className="button button-secondary" href="#/browse">Browse the catalog</a>
      )}
    </section>
  );
}

function ProductArtwork({ product, eager = false }) {
  if (!product.image_url) {
    return (
      <div className="artwork artwork-placeholder" aria-label="No product photo available">
        <span className="artwork-fallback"><GuitarMark /></span>
      </div>
    );
  }

  return (
    <div className="artwork">
      <span className="artwork-fallback" aria-hidden="true"><GuitarMark /></span>
      <img
        src={product.image_url}
        alt=""
        loading={eager ? "eager" : "lazy"}
        onLoad={(event) => {
          event.currentTarget.dataset.loaded = "true";
        }}
        onError={(event) => {
          event.currentTarget.hidden = true;
          event.currentTarget.parentElement.classList.add("artwork-placeholder");
        }}
      />
    </div>
  );
}

function AvailabilityBadge({ availability }) {
  if (availability.tone === "available") return null;

  return (
    <span className={`availability availability-${availability.tone}`}>
      {availability.label}
    </span>
  );
}

function ProductCard({ product, eager = false }) {
  const detailHref = `#/product/${product.id}`;

  return (
    <article className={`product-card product-card-${product.availability.tone}`}>
      <a className="product-image-link" href={detailHref} aria-label={`View details for ${product.name}`}>
        <ProductArtwork product={product} eager={eager} />
      </a>
      <div className="product-card-body">
        <div className="product-meta-row">
          <p className="product-category">{product.category}</p>
          <AvailabilityBadge availability={product.availability} />
        </div>
        <h3><a href={detailHref}>{product.name}</a></h3>
        <p className="product-sku">{product.sku}</p>
        <div className="product-card-footer">
          <p className="price">{formatPeso(product.price)}</p>
          <a className="text-link" href={detailHref} aria-label={`View ${product.name}`}>
            View details <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  );
}

function ProductGrid({ products, eagerFirst = false }) {
  return (
    <div className="product-grid">
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} eager={eagerFirst && index === 0} />
      ))}
    </div>
  );
}

function HomeScreen() {
  const vm = useCatalogViewModel(CatalogModel, { limit: 3 });

  return (
    <main id="main">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Curated in Manila · Est. 2026</p>
          <h1>Find the guitar that keeps its story.</h1>
          <p className="hero-value">Vintage and pre-owned instruments, presented with clear details and honest availability.</p>
          <a className="button button-primary" href="#/browse">
            Browse the vault <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="hero-aside" aria-hidden="true">
          <p>TV</p>
          <GuitarMark />
          <span>Archive<br />No. 01</span>
        </div>
      </section>

      <section className="collection-section" aria-labelledby="featured-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">From the catalog</p>
            <h2 id="featured-title">Featured instruments</h2>
          </div>
          <a className="text-link section-link" href="#/browse">View all guitars <span aria-hidden="true">→</span></a>
        </div>

        {vm.status === "loading" && <LoadingState message="Selecting featured instruments…" />}
        {vm.status === "error" && <ErrorState message={vm.error} onRetry={vm.retry} />}
        {vm.status === "empty" && <EmptyState query="featured instruments" />}
        {vm.status === "ready" && <ProductGrid products={vm.rows} eagerFirst />}
      </section>

      <section className="promise-strip" aria-label="ToneVault promises">
        <p><span>01</span> Clear peso pricing</p>
        <p><span>02</span> Visible stock status</p>
        <p><span>03</span> Focused catalog details</p>
      </section>
    </main>
  );
}

function BrowseScreen() {
  const vm = useCatalogViewModel(CatalogModel);

  return (
    <main id="main" className="browse-page">
      <section className="page-intro">
        <p className="eyebrow">The collection</p>
        <h1>Browse the vault</h1>
        <p>Search our live catalog by brand, model, year, or finish.</p>
      </section>

      <form className="search-form" onSubmit={vm.submitSearch} role="search">
        <label htmlFor="catalog-search">Search guitars</label>
        <div className="search-row">
          <input
            id="catalog-search"
            name="q"
            type="search"
            value={vm.query}
            onChange={(event) => vm.setQuery(event.target.value)}
            placeholder="Try “Fender” or “Cherry”"
            autoComplete="off"
          />
          <button className="button button-primary" type="submit">Search</button>
        </div>
      </form>

      <section className="results-section" aria-labelledby="results-title">
        <div className="results-heading">
          <h2 id="results-title">{vm.searchedFor ? `Results for “${vm.searchedFor}”` : "All instruments"}</h2>
          {vm.status === "ready" && <p>{vm.rows.length} {vm.rows.length === 1 ? "listing" : "listings"}</p>}
        </div>

        {vm.status === "loading" && <LoadingState message="Loading the catalog…" />}
        {vm.status === "error" && <ErrorState message={vm.error} onRetry={vm.retry} />}
        {vm.status === "empty" && <EmptyState query={vm.searchedFor} onClear={vm.clearSearch} />}
        {vm.status === "ready" && <ProductGrid products={vm.rows} />}
      </section>
    </main>
  );
}

function DetailNotFound({ id }) {
  return (
    <section className="state-panel detail-state">
      <p className="eyebrow">Not found</p>
      <h1>No guitar exists with ID “{id}”.</h1>
      <p>The listing may have moved, or the address may be incorrect.</p>
      <a className="button button-primary" href="#/browse">Return to Browse</a>
    </section>
  );
}

function DetailScreen({ id }) {
  const vm = useProductDetailViewModel(CatalogModel, id);

  return (
    <main id="main" className="detail-page">
      <a className="back-link" href="#/browse"><span aria-hidden="true">←</span> Back to Browse</a>

      {vm.status === "loading" && <LoadingState message="Loading this instrument…" />}
      {vm.status === "error" && <ErrorState message={vm.error} onRetry={vm.retry} />}
      {vm.status === "empty" && <DetailNotFound id={id} />}
      {vm.status === "ready" && vm.product && (
        <article className="product-detail">
          <ProductArtwork product={vm.product} eager />
          <div className="detail-copy">
            <div className="detail-topline">
              <p className="eyebrow">{vm.product.category}</p>
              <AvailabilityBadge availability={vm.product.availability} />
            </div>
            <h1>{vm.product.name}</h1>
            <p className="detail-price">{formatPeso(vm.product.price)}</p>
            <p className="detail-intro">A ToneVault catalog listing with live price and stock data from the collection database.</p>

            <dl className="detail-facts">
              <div><dt>Catalog ID</dt><dd>{vm.product.id}</dd></div>
              <div><dt>SKU</dt><dd>{vm.product.sku}</dd></div>
              <div><dt>Category</dt><dd>{vm.product.category}</dd></div>
              <div><dt>Availability</dt><dd>{vm.product.availability.label}</dd></div>
            </dl>

            <a className="button button-primary detail-action" href="#/browse">
              Continue browsing <span aria-hidden="true">→</span>
            </a>
          </div>
        </article>
      )}
    </main>
  );
}

function RouteNotFound() {
  return (
    <main id="main" className="detail-page">
      <section className="state-panel detail-state">
        <p className="eyebrow">404</p>
        <h1>This page is outside the vault.</h1>
        <p>Use the catalog to continue exploring ToneVault.</p>
        <a className="button button-primary" href="#/browse">Open Browse</a>
      </section>
    </main>
  );
}

function App() {
  const route = useHashRoute();
  const detailMatch = route.match(/^\/product\/([^/]+)$/);

  let screen = <RouteNotFound />;
  if (route === "/") screen = <HomeScreen />;
  if (route === "/browse") screen = <BrowseScreen />;
  if (detailMatch) screen = <DetailScreen id={decodeURIComponent(detailMatch[1])} />;

  return (
    <>
      <SiteHeader />
      {screen}
      <SiteFooter />
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
