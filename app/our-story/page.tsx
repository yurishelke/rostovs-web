import Link from 'next/link';
import Image from 'next/image';

export default function OurStoryPage() {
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
                  <Link className="text-sm font-medium leading-normal hover:text-brand-green transition-colors" href="/">Shop</Link>
                  <Link className="text-sm font-medium leading-normal text-brand-green" href="/our-story">Our Story</Link>
                  <Link className="text-sm font-medium leading-normal hover:text-brand-green transition-colors" href="#">Sustainability</Link>
                  <Link className="text-sm font-medium leading-normal hover:text-brand-green transition-colors" href="#">Contact</Link>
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
                    className="flex min-h-[60vh] flex-col gap-6 bg-cover bg-center bg-no-repeat @[480px]:gap-8 @[480px]:rounded-xl items-center justify-center p-4 text-center"
                    style={{ backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.5) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuBW9YXDQv-53f-MvQd9qkkfucbcg2y8E0Jx1_2kOq1VJ-1MEZa9_oc7IqKaxRtKVaVGJjBqFyiVKgx0sPS0kucgq2R41LTQDdS6ifxwMpCljPyh__h4rbilv5ENscnWdN-64b2GLtBczLRQorilklxOU4dwGIO1rf1ENEcR83kVe-RWnsCX2TruehMRt7Hhe64Pqm7gZWSt2Ohrz4s6lbUy3rBAohkcmF-fhUM0nWmE6N-Em7JIbB50LUJNyss-6BPiZ7mjQQxpLao")' }}
                  >
                    <div className="flex flex-col gap-2 max-w-xl text-center text-white">
                      <h1 className="text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-6xl @[480px]:font-black @[480px]:leading-tight @[480px]:tracking-[-0.033em]">
                        From Our Family to Yours, Since 1979
                      </h1>
                      <h2 className="text-base font-normal leading-normal @[480px]:text-lg @[480px]:font-normal @[480px]:leading-normal">
                        Discover our passion for ethically sourced, sustainably roasted coffee.
                      </h2>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* BodyText */}
              <div className="mx-auto max-w-3xl py-12 md:py-20">
                <p className="px-4 pb-3 pt-1 text-center text-lg font-normal leading-relaxed md:text-xl">
                  Welcome to Rostov's. We're a family-run roastery with a deep love for coffee and an unwavering commitment to our community and planet. Our journey began with a simple idea: to bring the world's finest coffees to our neighborhood, roasted with care and integrity.
                </p>
              </div>
              
              {/* Timeline Section */}
              <div className="w-full py-12 md:py-20">
                <div className="mx-auto max-w-3xl">
                  {/* SectionHeader */}
                  <h2 className="px-4 pb-8 pt-5 text-center text-3xl font-bold leading-tight tracking-[-0.033em] md:text-4xl md:font-black md:leading-tight md:tracking-[-0.033em]">
                    Our Journey Since 1979
                  </h2>
                  
                  {/* Timeline */}
                  <div className="grid grid-cols-[auto_1fr] gap-x-4 px-4 md:gap-x-6">
                    {/* Timeline Item 1 */}
                    <div className="flex flex-col items-center gap-1 pt-3">
                      <div className="flex size-8 items-center justify-center rounded-full bg-primary/20 text-primary">
                        <span className="material-symbols-outlined">store</span>
                      </div>
                      <div className="w-0.5 grow bg-primary/20"></div>
                    </div>
                    <div className="flex flex-1 flex-col pb-10 pt-2">
                      <p className="text-lg font-medium leading-normal text-brand-text-light dark:text-brand-text-dark">Founded in Richmond</p>
                      <p className="text-base font-normal leading-normal text-brand-green">1979</p>
                      <p className="mt-2 text-base text-brand-text-light/80 dark:text-brand-text-dark/80">
                        Our story begins with a small storefront and a big dream: to share exceptional coffee with our community.
                      </p>
                    </div>
                    
                    {/* Timeline Item 2 */}
                    <div className="flex flex-col items-center gap-1">
                      <div className="w-0.5 grow bg-primary/20"></div>
                      <div className="flex size-8 items-center justify-center rounded-full bg-primary/20 text-primary">
                        <span className="material-symbols-outlined">group</span>
                      </div>
                      <div className="w-0.5 grow bg-primary/20"></div>
                    </div>
                    <div className="flex flex-1 flex-col pb-10 pt-1">
                      <p className="text-lg font-medium leading-normal text-brand-text-light dark:text-brand-text-dark">The Next Generation Joins</p>
                      <p className="text-base font-normal leading-normal text-brand-green">2005</p>
                      <p className="mt-2 text-base text-brand-text-light/80 dark:text-brand-text-dark/80">
                        With fresh perspectives and a shared passion, the second generation of the Rostov family joins the business.
                      </p>
                    </div>
                    
                    {/* Timeline Item 3 */}
                    <div className="flex flex-col items-center gap-1">
                      <div className="w-0.5 grow bg-primary/20"></div>
                      <div className="flex size-8 items-center justify-center rounded-full bg-primary/20 text-primary">
                        <span className="material-symbols-outlined">public</span>
                      </div>
                      <div className="w-0.5 grow bg-primary/20"></div>
                    </div>
                    <div className="flex flex-1 flex-col pb-10 pt-1">
                      <p className="text-lg font-medium leading-normal text-brand-text-light dark:text-brand-text-dark">First Direct-Trade Partnership</p>
                      <p className="text-base font-normal leading-normal text-brand-green">2012</p>
                      <p className="mt-2 text-base text-brand-text-light/80 dark:text-brand-text-dark/80">
                        We establish our first direct relationship with farmers, ensuring ethical practices from bean to cup.
                      </p>
                    </div>
                    
                    {/* Timeline Item 4 */}
                    <div className="flex flex-col items-center gap-1">
                      <div className="w-0.5 grow bg-primary/20"></div>
                      <div className="flex size-8 items-center justify-center rounded-full bg-primary/20 text-primary">
                        <span className="material-symbols-outlined">recycling</span>
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col pb-3 pt-1">
                      <p className="text-lg font-medium leading-normal text-brand-text-light dark:text-brand-text-dark">Green Roasting Initiative</p>
                      <p className="text-base font-normal leading-normal text-brand-green">2020</p>
                      <p className="mt-2 text-base text-brand-text-light/80 dark:text-brand-text-dark/80">
                        Implementing new, energy-efficient roasting technology to reduce our carbon footprint and champion sustainability.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Core Values Section */}
              <div className="w-full bg-primary/5 dark:bg-primary/10 rounded-xl py-12 md:py-20">
                <div className="mx-auto max-w-5xl px-4">
                  <h2 className="pb-10 pt-5 text-center text-3xl font-bold leading-tight tracking-[-0.033em] md:text-4xl md:font-black md:leading-tight md:tracking-[-0.033em]">
                    Our Core Values
                  </h2>
                  <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                    {/* Value Card 1 */}
                    <div className="flex flex-col items-center rounded-lg bg-white/50 dark:bg-black/20 p-8 text-center shadow-sm">
                      <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-primary text-white">
                        <span className="material-symbols-outlined text-3xl">energy_savings_leaf</span>
                      </div>
                      <h3 className="mb-2 text-xl font-bold">Ethical Sourcing</h3>
                      <p className="text-brand-text-light/80 dark:text-brand-text-dark/80">
                        We partner directly with farmers to ensure fair wages and sustainable practices that protect both people and the planet.
                      </p>
                    </div>
                    
                    {/* Value Card 2 */}
                    <div className="flex flex-col items-center rounded-lg bg-white/50 dark:bg-black/20 p-8 text-center shadow-sm">
                      <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-primary text-white">
                        <span className="material-symbols-outlined text-3xl">local_fire_department</span>
                      </div>
                      <h3 className="mb-2 text-xl font-bold">Green Roasting</h3>
                      <p className="text-brand-text-light/80 dark:text-brand-text-dark/80">
                        Our state-of-the-art roastery minimizes environmental impact, using energy-efficient technology for a cleaner cup.
                      </p>
                    </div>
                    
                    {/* Value Card 3 */}
                    <div className="flex flex-col items-center rounded-lg bg-white/50 dark:bg-black/20 p-8 text-center shadow-sm">
                      <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-primary text-white">
                        <span className="material-symbols-outlined text-3xl">diversity_3</span>
                      </div>
                      <h3 className="mb-2 text-xl font-bold">Community Focused</h3>
                      <p className="text-brand-text-light/80 dark:text-brand-text-dark/80">
                        From our local neighborhood to our global partners, we believe in building strong, supportive communities.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Meet The Family Section */}
              <div className="w-full py-12 md:py-20">
                <div className="mx-auto max-w-5xl">
                  <h2 className="px-4 pb-10 pt-5 text-center text-3xl font-bold leading-tight tracking-[-0.033em] md:text-4xl md:font-black md:leading-tight md:tracking-[-0.033em]">
                    The Rostov's Family Today
                  </h2>
                  <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {/* Family Member 1 */}
                    <div className="flex flex-col items-center text-center">
                      <div className="mb-4 h-40 w-40 overflow-hidden rounded-full">
                        <Image
                          className="h-full w-full object-cover"
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-QiewEhNrZKmwerbEOEMZad0hSfetUnn8ZIz2NNY5UX6hsOhOFtzqHuTZrJ0fGXJmK9NHfn6UfEd257UdP3TFCuZoDH9YdpG34CDCttibEL-3-VENEK9wa_1KRdnZBVyFPSqORgilwxs4n1u75d6-9EVSWErSV470c_HysN_6FspyFwVwO1OIP53YrZtLcR0pckM0wmOfd6SdloVKMzDncCruEGG-Z4F-tXOr8QKiVZ2xDefkEU2YSUWozSO1u9VyDHuTibpUt0c"
                          alt="Portrait of John Rostov, a smiling man with a beard."
                          width={160}
                          height={160}
                        />
                      </div>
                      <h3 className="text-lg font-bold">John Rostov</h3>
                      <p className="text-sm text-brand-green">Founder &amp; Head Roaster</p>
                      <p className="mt-2 text-sm italic text-brand-text-light/70 dark:text-brand-text-dark/70">
                        "It all started with a love for a good cup of coffee. That's still what drives us."
                      </p>
                    </div>
                    
                    {/* Family Member 2 */}
                    <div className="flex flex-col items-center text-center">
                      <div className="mb-4 h-40 w-40 overflow-hidden rounded-full">
                        <Image
                          className="h-full w-full object-cover"
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBpOXCHDxHR375xx8fSJyLLJjI-Pze6VakwXCgteYJMzapFLvDE1EcpOJPi-XYWewJ5WB6B3KFJMcaX95PkwCjeSm6D1tIko1EiV1Scs3ytr8FZnojus-P-ruqcjxQZcWq2DpMx3YdMgj0KF0qiTZB85_5gyLCL7MH7rCvsetpGv_VFZafOKsXY2sXEzYfwtpndUnp3pzhJvihjStrus9hmEmyQ1qJmlBT9jJ7d-OtpFTRGTIEMZlVLx6yFBzBoBhRayN4E8hcuXWs"
                          alt="Portrait of Sarah Rostov, a woman with glasses and curly hair."
                          width={160}
                          height={160}
                        />
                      </div>
                      <h3 className="text-lg font-bold">Sarah Rostov</h3>
                      <p className="text-sm text-brand-green">CEO &amp; Sourcing Director</p>
                      <p className="mt-2 text-sm italic text-brand-text-light/70 dark:text-brand-text-dark/70">
                        "Connecting with our farmers is the most rewarding part of my job."
                      </p>
                    </div>
                    
                    {/* Family Member 3 */}
                    <div className="flex flex-col items-center text-center">
                      <div className="mb-4 h-40 w-40 overflow-hidden rounded-full">
                        <Image
                          className="h-full w-full object-cover"
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCh45D0RUBQiD7MmVVMuW084gqJhhEfsYZnFWQdC1-DoVZNojCHpQR0oi87Bt0Add63AB2bCZlOhAQfnpR8OjUdE1CGSKPRjS7rJzh70IY4-Ku66GQnLDQqjczNdNLpWt9oNz69SBGC4KXOvMOuZL8aonyFqvQf6aSP3bDvbOIwDVApR9bCzTNRrJE1hUhrtXl3dTnH1vBS3UEVBXSP-2iVRtnP95z99fxgzm03kAhHWp5FMe-RdKrX9DNWayf9fkVvKUB22kIDA2Y"
                          alt="Portrait of Emily Carter, a young woman with long hair."
                          width={160}
                          height={160}
                        />
                      </div>
                      <h3 className="text-lg font-bold">Emily Carter</h3>
                      <p className="text-sm text-brand-green">Head of Sustainability</p>
                      <p className="mt-2 text-sm italic text-brand-text-light/70 dark:text-brand-text-dark/70">
                        "Every choice we make is a chance to do better for our planet."
                      </p>
                    </div>
                    
                    {/* Family Member 4 */}
                    <div className="flex flex-col items-center text-center">
                      <div className="mb-4 h-40 w-40 overflow-hidden rounded-full">
                        <Image
                          className="h-full w-full object-cover"
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHrO-hM04eMjwbpFgvRZSqWOofVh5uViilvQax0SvTC8DrAXcIscGq7DlZ-WAjL7iHUA-lczc0PUHGt0qr_0-M4y1lQTrDo_j0xQ2Bd67Yk0v9_YGvG3B0Xp7FvAO9UC3M7-GwyaBLpsoOjsohB17T7E6vy2SJEE-s-din7SzKRuEzutppnonec06i8u7agSf-EAef0XT3bwd1H8poDjzeDgoxWLD3X8j1_wHekiuAvxlDmF60Wja0tbhIHl_ZJtZT1l-Hnt-pUGY"
                          alt="Portrait of Michael Chen, a smiling man in a suit."
                          width={160}
                          height={160}
                        />
                      </div>
                      <h3 className="text-lg font-bold">Michael Chen</h3>
                      <p className="text-sm text-brand-green">Community Manager</p>
                      <p className="mt-2 text-sm italic text-brand-text-light/70 dark:text-brand-text-dark/70">
                        "Coffee brings people together. It's a privilege to be a part of that."
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* CTA Banner */}
              <div className="my-12 md:my-20">
                <div className="flex flex-col items-center justify-center gap-6 rounded-xl bg-brand-brown text-brand-cream p-10 text-center md:p-16">
                  <h2 className="text-3xl font-bold leading-tight tracking-[-0.033em] md:text-4xl md:font-black md:leading-tight md:tracking-[-0.033em]">
                    Taste the Difference Commitment Makes
                  </h2>
                  <p className="max-w-xl">
                    From our family's roastery to your morning cup, experience coffee that's crafted with purpose. Explore our single-origin and signature blends.
                  </p>
                  <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity">
                    <span className="truncate">Explore Our Coffees</span>
                  </button>
                </div>
              </div>
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}