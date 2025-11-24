import Link from 'next/link';

export default function Home() {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden bg-background-light dark:bg-background-dark font-display text-brand-text-light dark:text-brand-text-dark">
      <div className="layout-container flex h-full grow flex-col">
        <div className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-40 flex flex-1 justify-center py-5">
          <div className="layout-content-container flex flex-col max-w-6xl flex-1">
            {/* TopNavBar */}
            <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-black/10 dark:border-white/10 px-6 sm:px-10 py-4 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm">
              <div className="flex items-center gap-4 text-brand-text-light dark:text-brand-text-dark">
                <div className="size-6 text-brand-green">
                  <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                    <path clipRule="evenodd" d="M12.0799 24L4 19.2479L9.95537 8.75216L18.04 13.4961L18.0446 4H29.9554L29.96 13.4961L38.0446 8.75216L44 19.2479L35.92 24L44 28.7521L38.0446 39.2479L29.96 34.5039L29.9554 44H18.0446L18.04 34.5039L9.95537 39.2479L4 28.7521L12.0799 24Z" fill="currentColor" fillRule="evenodd"></path>
                  </svg>
                </div>
                <h2 className="text-lg font-bold leading-tight tracking-[-0.015em]">Rostov's Coffee &amp; Tea</h2>
              </div>
              <div className="hidden md:flex flex-1 justify-end gap-8">
                <div className="flex items-center gap-9">
                  <Link className="text-sm font-medium leading-normal hover:text-brand-green transition-colors" href="/shop">Shop</Link>
                  <Link className="text-sm font-medium leading-normal hover:text-brand-green transition-colors" href="/our-story">Our Story</Link>
                  <a className="text-sm font-medium leading-normal hover:text-brand-green transition-colors" href="#">Sustainability</a>
                  <a className="text-sm font-medium leading-normal hover:text-brand-green transition-colors" href="#">Contact</a>
                </div>
                <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity">
                  <span className="truncate">Order for Pickup</span>
                </button>
              </div>
            </header>
            <main className="flex flex-col gap-16 md:gap-24 py-16 md:py-24">
              {/* HeroSection */}
              <div className="@container">
                <div className="@[480px]:p-4">
                  <div
                    className="flex min-h-[520px] flex-col gap-6 bg-cover bg-center bg-no-repeat @[480px]:gap-8 @[480px]:rounded-xl items-center justify-center p-4 text-center"
                    style={{ backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0.6) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuDZILdfwYZJM9OPkx4oR2hn4PwBJsfeJ6V1h0htPAQaMBwxGzyfKxUtnjC2b86C9yB75TLuCqALrw78g8TjI6toaHHiaj5VvhN1PbFz07zsD6nRLxmjYR-07iG0I8d9Db52fEtxCamzn2j2LqmbU8YwWcaalyvnmIMH2p3VtvpM2G7a2hmZurOaixYJVhA8Cinm3eW-6JLUQmQ46628emDIAyIE8dDHXruwmypEKPYQhr5kAGvstKs3CwQmAwRbJOEs_keCmVFrsgA")' }}
                  >
                    <div className="flex flex-col gap-4 max-w-3xl">
                      <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-6xl @[480px]:font-black @[480px]:leading-tight @[480px]:tracking-[-0.033em]">
                        Artisanal Coffee, Roasted Fresh in Rostov
                      </h1>
                      <h2 className="text-white/90 text-lg font-normal leading-normal @[480px]:text-xl @[480px]:font-normal @[480px]:leading-normal">
                        Experience the rich tradition of a family-run roastery, committed to quality and sustainability since 1979.
                      </h2>
                    </div>
                    <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity">
                      <span className="truncate">Explore Our Coffees</span>
                    </button>
                  </div>
                </div>
              </div>
              {/* Brand Introduction Card */}
              <section className="flex flex-col items-center text-center gap-4 px-4">
                <h4 className="text-brand-brown dark:text-brand-green text-sm font-bold leading-normal tracking-[0.015em] px-4 py-2">A Family Tradition Since 1979</h4>
                <p className="text-lg max-w-3xl font-normal leading-relaxed">
                  Rostov's Coffee &amp; Tea is a family-run roastery dedicated to the craft of exceptional coffee. For over four decades, we've been sourcing the world's finest beans and roasting them to perfection, sharing our passion with the community we love.
                </p>
              </section>
              {/* Product Showcase Grid */}
              <section className="flex flex-col gap-8 px-4">
                <h3 className="text-3xl font-bold text-center">Featured Coffees</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {/* Product Card 1 */}
                  <div className="flex flex-col gap-4 rounded-xl overflow-hidden border border-black/10 dark:border-white/10 bg-white/50 dark:bg-black/20">
                    <img
                      className="w-full h-64 object-cover"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLC6i-usO_4HMhWmhoUYZM0J7ygVF6m-KEgKyAq3aGRZBlBdoMiz2JQDT0KTRffo693YMfAnYEDpsXwDSTY-F8BYJBS446jA288hdBAdHayArOWaK9WIEE8iMh-W6Q_61SJ9BwuyxUEyW0zgdp_I6w-o2W1TerFD8vDG82pVNitH9ga8gEczcBgeKfJ_ZozhUgd6bRZJxT9onBcHrCnBESYbs9D_llQK4RNfaBp4w4YR7hoQqvCS6Bmp1hgmvpqZwu7RsfOXzR08Y"
                      alt="A bag of Rostov's House Blend coffee beans."
                    />
                    <div className="p-6 pt-0 flex flex-col gap-4">
                      <h4 className="text-xl font-bold">House Blend</h4>
                      <p className="text-base leading-relaxed">A perfectly balanced, full-bodied blend with notes of chocolate and toasted almond. Our daily favorite.</p>
                      <button className="mt-2 flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 px-4 bg-primary/20 text-brand-green text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/30 transition-colors">
                        <span className="truncate">View Details</span>
                      </button>
                    </div>
                  </div>
                  {/* Product Card 2 */}
                  <div className="flex flex-col gap-4 rounded-xl overflow-hidden border border-black/10 dark:border-white/10 bg-white/50 dark:bg-black/20">
                    <img
                      className="w-full h-64 object-cover"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBB2WlfZA-yvOBhHf8hj1Lg7aJSC084Mx55NQkqChuNtHWHit3rhFRKwaR8WKVYO7GSxq-Qd31cncKAm_SPURunCChWq8pVsfRMK6FNvtdt3NG8F5j8B-ZZgpvGdkcHEMctZLD_3uaoJ0HhqYJm7nWT6qc8YdTII2pbRvDRkuox1cTsEoG6y6Gz2EC_XXizru6sjdd9-4NXZQAgqoouVbHc0QEYzykhWSlNXFybO2ET5qCmS-lplVOGb6JfgfDHF2kk2ugXYiSOvVM"
                      alt="A cup of black coffee next to a bag of Single-Origin Ethiopia beans."
                    />
                    <div className="p-6 pt-0 flex flex-col gap-4">
                      <h4 className="text-xl font-bold">Single-Origin Ethiopia</h4>
                      <p className="text-base leading-relaxed">A bright and vibrant coffee with distinct floral and citrus notes. A true taste of its origin.</p>
                      <button className="mt-2 flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 px-4 bg-primary/20 text-brand-green text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/30 transition-colors">
                        <span className="truncate">View Details</span>
                      </button>
                    </div>
                  </div>
                  {/* Product Card 3 */}
                  <div className="flex flex-col gap-4 rounded-xl overflow-hidden border border-black/10 dark:border-white/10 bg-white/50 dark:bg-black/20">
                    <img
                      className="w-full h-64 object-cover"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgL3C9-H5dWBD1dCJ5MuUG6u2F13MlBzQVIH9FU71TrusrRwVhEIfo4xl3qXbF9rT0tdhOv4BZmq9VN3YCjEbhP8PdOOoGjNfXHzUygTlmV13C76SrtySAHDZXpRSUCm5rr05MHX4jS6gQXqjc58MX8-VAwGAQC08PuDJGrIpdyYj3a-cw2_m3QQYyFzmN7bgBp6F2g2IHJzpbmK8IEAWPXsVy3dczS0sM-W68CybjK3Cmk8w2yeiLg8JE_xuI9mxR0oeAV-GrwMk"
                      alt="A dark-roasted batch of Decaf Reserve coffee beans."
                    />
                    <div className="p-6 pt-0 flex flex-col gap-4">
                      <h4 className="text-xl font-bold">Decaf Reserve</h4>
                      <p className="text-base leading-relaxed">All the rich, smooth flavor you love, without the caffeine. Naturally processed for a clean finish.</p>
                      <button className="mt-2 flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 px-4 bg-primary/20 text-brand-green text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/30 transition-colors">
                        <span className="truncate">View Details</span>
                      </button>
                    </div>
                  </div>
                </div>
              </section>
              {/* Sustainability & Ecology Section */}
              <div className="flex flex-col gap-10 px-4 @container">
                <div className="flex flex-col gap-4 items-center text-center">
                  <h3 className="text-brand-text-light dark:text-brand-text-dark tracking-light text-3xl font-bold leading-tight @[480px]:text-4xl @[480px]:font-black @[480px]:leading-tight @[480px]:tracking-[-0.033em] max-w-[720px]">
                    Our Commitment to a Greener Planet
                  </h3>
                  <p className="text-lg max-w-3xl font-normal leading-relaxed">
                    We believe great coffee shouldn't come at the expense of our environment. We are dedicated to sustainable practices at every step of our process.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-0">
                  <div className="flex flex-1 gap-4 rounded-xl border border-black/10 dark:border-white/10 bg-white/50 dark:bg-black/20 p-6 flex-col items-center text-center">
                    <div className="text-brand-green">
                      <span className="material-symbols-outlined" style={{ fontSize: '36px' }}>eco</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <h4 className="text-xl font-bold leading-tight">Ethically Sourced Beans</h4>
                      <p className="text-base leading-relaxed text-brand-text-light/80 dark:text-brand-text-dark/80">We partner with farms that prioritize fair labor and sustainable agriculture.</p>
                    </div>
                  </div>
                  <div className="flex flex-1 gap-4 rounded-xl border border-black/10 dark:border-white/10 bg-white/50 dark:bg-black/20 p-6 flex-col items-center text-center">
                    <div className="text-brand-green">
                      <span className="material-symbols-outlined" style={{ fontSize: '36px' }}>recycling</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <h4 className="text-xl font-bold leading-tight">Eco-Friendly Packaging</h4>
                      <p className="text-base leading-relaxed text-brand-text-light/80 dark:text-brand-text-dark/80">Our bags and materials are chosen to minimize environmental impact.</p>
                    </div>
                  </div>
                  <div className="flex flex-1 gap-4 rounded-xl border border-black/10 dark:border-white/10 bg-white/50 dark:bg-black/20 p-6 flex-col items-center text-center">
                    <div className="text-brand-green">
                      <span className="material-symbols-outlined" style={{ fontSize: '36px' }}>groups</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <h4 className="text-xl font-bold leading-tight">Community Focused</h4>
                      <p className="text-base leading-relaxed text-brand-text-light/80 dark:text-brand-text-dark/80">We actively support local initiatives and work to strengthen our community.</p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Local Pickup Banner */}
              <section className="rounded-xl bg-brand-brown text-brand-cream p-10 md:p-16 flex flex-col items-center text-center gap-6">
                <h3 className="text-3xl md:text-4xl font-bold">Order Ahead for Easy Pickup</h3>
                <p className="text-lg leading-relaxed max-w-2xl">Call us to place your order, and we'll have it ready for you. Freshly roasted and waiting.</p>
                <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8 mt-4">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined">call</span>
                    <a className="text-xl font-bold hover:underline" href="tel:123-456-7890">123-456-7890</a>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined">location_on</span>
                    <a className="text-xl font-bold hover:underline" href="#">123 Coffee Lane, Rostov</a>
                  </div>
                </div>
              </section>
            </main>
            {/* Footer */}
            <footer className="border-t border-black/10 dark:border-white/10 py-12 px-4">
              <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
                <div>
                  <h4 className="font-bold text-lg mb-4">Rostov's Coffee &amp; Tea</h4>
                  <p className="text-sm text-brand-text-light/80 dark:text-brand-text-dark/80">Family-run roastery since 1979.</p>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-4">Quick Links</h4>
                  <ul className="space-y-2 text-sm">
                    <li><a className="hover:text-brand-green transition-colors" href="#">Shop</a></li>
                    <li><Link className="hover:text-brand-green transition-colors" href="/our-story">Our Story</Link></li>
                    <li><a className="hover:text-brand-green transition-colors" href="#">Sustainability</a></li>
                    <li><a className="hover:text-brand-green transition-colors" href="#">Contact</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-4">Follow Us</h4>
                  <div className="flex justify-center md:justify-start gap-4">
                    {/* Social Icons would go here */}
                    <a className="hover:text-brand-green transition-colors" href="#">Instagram</a>
                    <a className="hover:text-brand-green transition-colors" href="#">Facebook</a>
                    <a className="hover:text-brand-green transition-colors" href="#">Twitter</a>
                  </div>
                </div>
              </div>
              <div className="text-center text-sm text-brand-text-light/60 dark:text-brand-text-dark/60 mt-12 pt-8 border-t border-black/10 dark:border-white/10">
                <p>© 2024 Rostov's Coffee &amp; Tea. All Rights Reserved.</p>
              </div>
            </footer>
          </div>
        </div>
      </div>
    </div>
  );
}
