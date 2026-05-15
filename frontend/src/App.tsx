import { ArrowRight, PackageSearch, ShoppingCart, SlidersHorizontal } from 'lucide-react';

const categories = ['Office', 'Bedroom', 'Kitchen', 'Decor', 'Doors', 'Wood & Material'];

export function App() {
  return (
    <main className="min-h-screen bg-base-100 text-base-content">
      <header className="border-b border-base-300 bg-base-100">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <div>
            <p className="text-sm font-medium text-primary">Wooden Store</p>
            <h1 className="text-xl font-semibold">Furniture catalog workspace</h1>
          </div>
          <button className="btn btn-primary btn-sm">
            <ShoppingCart size={16} />
            Cart
          </button>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-8 lg:grid-cols-[260px_1fr]">
        <aside className="space-y-4">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-base-content/70">
              Categories
            </h2>
            <nav className="mt-3 grid gap-2">
              {categories.map((category) => (
                <button key={category} className="btn btn-ghost justify-between">
                  {category}
                  <ArrowRight size={16} />
                </button>
              ))}
            </nav>
          </div>
        </aside>

        <section className="space-y-6">
          <div className="flex flex-col gap-4 border-b border-base-300 pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-3xl font-semibold">Browse wooden products</h2>
              <p className="mt-2 max-w-2xl text-base-content/70">
                Initial storefront shell for catalog, variants, cart, checkout, and custom inquiries.
              </p>
            </div>
            <button className="btn btn-outline">
              <SlidersHorizontal size={18} />
              Filters
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {['Solid wood office desk', 'Walnut bedroom set', 'Custom kitchen cabinet'].map((name) => (
              <article key={name} className="card border border-base-300 bg-base-100 shadow-sm">
                <div className="card-body">
                  <PackageSearch className="text-primary" size={28} />
                  <h3 className="card-title text-lg">{name}</h3>
                  <p className="text-sm text-base-content/70">
                    Product card placeholder with variant-aware pricing and stock labels coming next.
                  </p>
                  <div className="card-actions justify-end">
                    <button className="btn btn-primary btn-sm">View</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}

