'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function ShopPage() {
  const [categoryFilters, setCategoryFilters] = useState({
    coffee: true,
    giftBoxes: false,
    appliances: false
  });

  const [roastFilters, setRoastFilters] = useState({
    light: false,
    medium: false,
    dark: false
  });

  const handleCategoryChange = (filter: keyof typeof categoryFilters) => {
    setCategoryFilters(prev => ({
      ...prev,
      [filter]: !prev[filter]
    }));
  };

  const handleRoastChange = (filter: keyof typeof roastFilters) => {
    setRoastFilters(prev => ({
      ...prev,
      [filter]: !prev[filter]
    }));
  };

  const products = [
    {
      id: 1,
      name: "Ethiopia Yirgacheffe",
      description: "Single Origin | Medium Roast",
      tastingNotes: "Bright, Lemon, Floral",
      price: 18.50,
      subscribePrice: 15.72,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCENfUCH6dug4i5zewyFafh6OAJ628gDaCGENs-au7EQxsa1oqo1X4ILa4j_noAhlH0S_nKO74WWpvQGV01NIGfWuNUZ_5395GRBzB1jS_xT1ZN6logWRZHE3vpNWe2-3fGSviyiop8Srj8j0Tbr0tjcdErPlIzGVBzk4DGH5B1fq95nCC01eFeFspRyCPmA18ybfGF84Av1th59_q-8ZbKXEiToqY567PC7_cJfxibLILjeoGpSGkCuQNwNoUTyIGTEvMLlmEMBm4"
    },
    {
      id: 2,
      name: "Colombia Supremo",
      description: "Single Origin | Medium Roast",
      tastingNotes: "Caramel, Citrus, Balanced",
      price: 18.00,
      subscribePrice: 15.30,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD-ZSRs35H5KlVcFFaiiYaktM4egcilNn-caGX8n292zpw236IOB-OHha-XAIqFgpsRcAN6u-M3TWQrI4FFWb2dIpfrswFvGykQ9y0CX9GH-i5omBuPqHajrGB314zzWeC24C8MUD-we9-GAAobaqAjdX8zvdIkVL74ZmttmwiPC1lXkujCFz051EJVTjiOGaIadAR1pp7wC6JRAaiJ4mDP03ikk26qgr9w_OB9XRQsD85B46pQIbJ6sUJJv6w_8JEPiovlf9_6Eb0"
    },
    {
      id: 3,
      name: "Coffee Lover Gift Box",
      description: "Curated Gift Set",
      tastingNotes: "Beans, Mug, & Dripper",
      price: 65.00,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAy4cPNGEe-rMqSEy8ch9Qrxvv5JdRKtdQSXhmoqDeuyG8T1RR1HmH4LeyLGhcDszTJ7hq2TSj91xcj4YHmABvKZT58FeKaawcdzh-Z3eT4Gf2arkxQbIcnzelfNdlpKmzw5sMPJuMiG-pz9ocIKg_ZNI9JC3teLHgKlCJ2rPu6bYg2Q67J6hkxDcmko5DXOd1XRpQecHm1BYkjtVt0EV3rT8_SPuPNbUwtAGBdcgRKToNk5yzvtSct0OiOUSTDqOm3V5A5oX-4Dls"
    },
    {
      id: 4,
      name: "Conical Burr Grinder",
      description: "Appliance",
      tastingNotes: "Consistent, precise grind",
      price: 99.95,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDf3if5kXBjIqEJi2upYvsK41amg9hubv44PUNuaPTHV7TlKCnSaKQwz9M-Y_6wyo_Y0OUFfPgg68w3n2YuK9o5SobfTwZE7FAwX1xStxTocxAmqiiVue2RaF63jFaaf4IQS3o4v866qE_zH_9AkjiplMd7JoKJMTzLu53nOnMvuwRXgFy7FyeKhQFdXerfCBUXGgFicLtjTH3T0RbMRMxdJuKit_g-8BjwPkp21OplsZpV7FhxeWA-IJ4N_WEaHrEze7qXe37XIb0"
    },
    {
      id: 5,
      name: "Brazil Santos",
      description: "Single Origin | Dark Roast",
      tastingNotes: "Nutty, Chocolatey, Smooth",
      price: 17.00,
      subscribePrice: 14.45,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCWisDEz_mQAmsarponzF7gR0KJDESf1hsAXWdGNTjXgKuqBHY_wFIaVNejPnGG3-SC3h2l2WETaH4mmu8yCl8dVjH01SMmvF7kWj_WIl_AFtgig-maqjs4fPyk8ZjRkHLqFzitmQJ547EVOAsPhH813vkQpz8Vn-fawqCp4Lf_wFXNydKN-6RLfG6YsUmyn6CTvsFB440XU01o-Wdp2sZFS9M96aIk22-yAHpe0ybBYL9InheIzOMRflwaAD7z6jbnnD6onW5UP_g"
    },
    {
      id: 6,
      name: "Morning Blend",
      description: "House Blend | Light Roast",
      tastingNotes: "Sweet, Mild, Refreshing",
      price: 16.50,
      subscribePrice: 14.02,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAJO8LuMo84NscIexbgmMCSEYMQEjpZnlhdKeqp0i-S3c7s7ERODn42MMEvloMWHhtTyqB5vMjaVfoGNhcwbjXFxPJNTahHFhxRc8ir9NNMbSL-W2dBVcyuJ_L4UCEQizF3r1a8weGiL1-jMCRcb81wpf8X7V7fqM2PeRv7GuYaenoR8SCll7FJHmWK_LARPyRZbN7xdkUAOLTAU8EAIq27frq7DuCYqIbRtAT9hBaezXl5T1qU5Aswk77Fid_C910K_IUEv_VWiZs"
    },
    {
      id: 7,
      name: "Glass Pour-Over Carafe",
      description: "Appliance",
      tastingNotes: "Elegant brewing",
      price: 35.00,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCn96QT-HaXtI2Cc8T5BQj2Rc6p8bSawm-dQ7-3FIOi29ek2dvPsDFGIro-YUibFPYUNQhi11culWCtJlBhT9W6DMOPH2p7QFDLb5aBGCdLrFEP1w-bFK6mGUDM-UcwSp53ZUzSix8XYwezHy1N6Y_lZZrVzj1R9kTGvQgoOmU2JQVKjSUbSoLBMDPh7QBQ2B5CUhHdPFB483RW9W82EIh3rZ6B8NXsOvzQ3YpR_m3XtJMe8OdAXD0i8obp7CHmB74-qzSdejab1e0"
    },
    {
      id: 8,
      name: "Roaster's Choice Gift Box",
      description: "Curated Monthly Selection",
      tastingNotes: "Discover new origins",
      price: 45.00,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAnN5JtfJ2aFxUilo-Rd7-wSShxx0ZIt409sSFtceNjk_N63HnpehKakXxdoHgPYyTBYwvb1k7G0Bj2Jsm_Qcp3VRLNCAYcMruZ6zaZ8EqeQAGQeY0ScgPXyOlgZqEu1HcFhLBDPtOi_TJjXMyNnQaJpx-IAWXY4vZOJ66E8JYwmQHB-4Ru9RjfsK1OKAosgN6TROYO7vcYY9AaEZCbpxb-TQgk75-AfvStGyXEfUQtpIVm9mDvRzmH4-77dHH8C_v-rGsv1-_BBWk"
    },
    {
      id: 9,
      name: "Decaf House Blend",
      description: "Decaffeinated | Medium Roast",
      tastingNotes: "Full-bodied, Smooth",
      price: 17.50,
      subscribePrice: 14.87,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCENfUCH6dug4i5zewyFafh6OAJ628gDaCGENs-au7EQxsa1oqo1X4ILa4j_noAhlH0S_nKO74WWpvQGV01NIGfWuNUZ_5395GRBzB1jS_xT1ZN6logWRZHE3vpNWe2-3fGSviyiop8Srj8j0Tbr0tjcdErPlIzGVBzk4DGH5B1fq95nCC01eFeFspRyCPmA18ybfGF84Av1th59_q-8ZbKXEiToqY567PC7_cJfxibLILjeoGpSGkCuQNwNoUTyIGTEvMLlmEMBm4"
    }
  ];

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
      <header className="sticky top-0 z-50 w-full border-b border-border-color/50 bg-background-light/80 backdrop-blur-sm dark:bg-background-dark/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between whitespace-nowrap px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <div className="size-6 text-primary">
              <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path clipRule="evenodd" d="M12.0799 24L4 19.2479L9.95537 8.75216L18.04 13.4961L18.0446 4H29.9554L29.96 13.4961L38.0446 8.75216L44 19.2479L35.92 24L44 28.7521L38.0446 39.2479L29.96 34.5039L29.9554 44H18.0446L18.04 34.5039L9.95537 39.2479L4 28.7521L12.0799 24Z" fill="currentColor" fillRule="evenodd"></path>
              </svg>
            </div>
            <h2 className="text-lg font-bold tracking-tight text-text-primary dark:text-background-light">Rostov&apos;s Coffee &amp; Tea</h2>
          </div>
          <nav className="hidden items-center gap-9 md:flex">
            <Link className="text-sm font-medium text-text-primary transition-colors hover:text-primary dark:text-background-light dark:hover:text-primary" href="/shop">Shop</Link>
            <Link className="text-sm font-medium text-text-primary transition-colors hover:text-primary dark:text-background-light dark:hover:text-primary" href="/our-story">About</Link>
            <a className="text-sm font-medium text-text-primary transition-colors hover:text-primary dark:text-background-light dark:hover:text-primary" href="#">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <button className="flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-transparent text-text-primary transition-colors hover:bg-black/5 dark:text-background-light dark:hover:bg-white/10">
              <span className="material-symbols-outlined text-2xl">search</span>
            </button>
            <button className="flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-transparent text-text-primary transition-colors hover:bg-black/5 dark:text-background-light dark:hover:bg-white/10">
              <span className="material-symbols-outlined text-2xl">person</span>
            </button>
            <button className="flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-transparent text-text-primary transition-colors hover:bg-black/5 dark:text-background-light dark:hover:bg-white/10">
              <span className="material-symbols-outlined text-2xl">shopping_bag</span>
            </button>
            <button className="flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-transparent text-text-primary transition-colors hover:bg-black/5 dark:text-background-light dark:hover:bg-white/10 md:hidden">
              <span className="material-symbols-outlined text-2xl">menu</span>
            </button>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6">
          <div className="flex flex-wrap gap-2">
            <Link className="text-sm font-medium text-text-secondary transition-colors hover:text-primary dark:text-gray-400 dark:hover:text-primary" href="/">Home</Link>
            <span className="text-sm font-medium text-text-secondary dark:text-gray-400">/</span>
            <span className="text-sm font-medium text-text-primary dark:text-background-light">Shop</span>
          </div>
          <div className="mt-2">
            <p className="text-4xl font-black tracking-tighter text-text-primary dark:text-background-light lg:text-5xl">Explore Our Collection</p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4 lg:gap-12">
          <aside className="col-span-1">
            <div className="sticky top-24">
              <h3 className="text-lg font-bold tracking-tight text-text-primary dark:text-background-light">Filters</h3>
              <div className="mt-4 space-y-6">
                <div>
                  <h4 className="text-base font-bold leading-tight tracking-tight text-text-primary dark:text-background-light">Category</h4>
                  <div className="mt-2 space-y-2">
                    <label className="flex items-center gap-x-3">
                      <input 
                        checked={categoryFilters.coffee} 
                        onChange={() => handleCategoryChange('coffee')}
                        className="h-5 w-5 rounded border-2 border-border-color bg-transparent text-primary focus:ring-primary focus:ring-offset-0" 
                        type="checkbox"
                      />
                      <p className="text-base font-normal leading-normal text-text-primary dark:text-gray-300">Coffee</p>
                    </label>
                    <label className="flex items-center gap-x-3">
                      <input 
                        checked={categoryFilters.giftBoxes} 
                        onChange={() => handleCategoryChange('giftBoxes')}
                        className="h-5 w-5 rounded border-2 border-border-color bg-transparent text-primary focus:ring-primary focus:ring-offset-0" 
                        type="checkbox"
                      />
                      <p className="text-base font-normal leading-normal text-text-primary dark:text-gray-300">Gift Boxes</p>
                    </label>
                    <label className="flex items-center gap-x-3">
                      <input 
                        checked={categoryFilters.appliances} 
                        onChange={() => handleCategoryChange('appliances')}
                        className="h-5 w-5 rounded border-2 border-border-color bg-transparent text-primary focus:ring-primary focus:ring-offset-0" 
                        type="checkbox"
                      />
                      <p className="text-base font-normal leading-normal text-text-primary dark:text-gray-300">Appliances</p>
                    </label>
                  </div>
                </div>
                <div>
                  <h4 className="text-base font-bold leading-tight tracking-tight text-text-primary dark:text-background-light">Roast</h4>
                  <div className="mt-2 space-y-2">
                    <label className="flex items-center gap-x-3">
                      <input 
                        checked={roastFilters.light} 
                        onChange={() => handleRoastChange('light')}
                        className="h-5 w-5 rounded border-2 border-border-color bg-transparent text-primary focus:ring-primary focus:ring-offset-0" 
                        type="checkbox"
                      />
                      <p className="text-base font-normal leading-normal text-text-primary dark:text-gray-300">Light</p>
                    </label>
                    <label className="flex items-center gap-x-3">
                      <input 
                        checked={roastFilters.medium} 
                        onChange={() => handleRoastChange('medium')}
                        className="h-5 w-5 rounded border-2 border-border-color bg-transparent text-primary focus:ring-primary focus:ring-offset-0" 
                        type="checkbox"
                      />
                      <p className="text-base font-normal leading-normal text-text-primary dark:text-gray-300">Medium</p>
                    </label>
                    <label className="flex items-center gap-x-3">
                      <input 
                        checked={roastFilters.dark} 
                        onChange={() => handleRoastChange('dark')}
                        className="h-5 w-5 rounded border-2 border-border-color bg-transparent text-primary focus:ring-primary focus:ring-offset-0" 
                        type="checkbox"
                      />
                      <p className="text-base font-normal leading-normal text-text-primary dark:text-gray-300">Dark</p>
                    </label>
                  </div>
                </div>
                <div>
                  <h4 className="text-base font-bold leading-tight tracking-tight text-text-primary dark:text-background-light">Price Range</h4>
                  <div className="mt-4">
                    <input className="w-full h-2 bg-border-color rounded-lg appearance-none cursor-pointer dark:bg-gray-700" style={{'--range-thumb-color': '#3A5B4F', '--range-track-color': '#D1D1D1'} as React.CSSProperties} type="range"/>
                    <div className="flex justify-between text-sm text-text-secondary dark:text-gray-400 mt-2">
                      <span>$10</span>
                      <span>$100</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-2 pt-4">
                  <button className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 bg-primary text-white gap-2 text-sm font-bold leading-normal min-w-0 px-4">Apply Filters</button>
                  <button className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 bg-transparent text-text-secondary border border-border-color hover:bg-black/5 dark:text-gray-300 dark:border-gray-600 dark:hover:bg-white/10 gap-2 text-sm font-bold leading-normal min-w-0 px-4">Clear All</button>
                </div>
              </div>
            </div>
          </aside>
          <div className="col-span-1 lg:col-span-3">
            <div className="flex justify-between items-center mb-6">
              <p className="text-sm text-text-secondary dark:text-gray-400">Showing 9 of 42 items</p>
              <div className="relative">
                <select className="appearance-none rounded-lg border border-border-color bg-transparent py-2 pl-3 pr-8 text-sm font-medium text-text-primary focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary dark:border-gray-600 dark:bg-background-dark dark:text-background-light">
                  <option>Sort by Popularity</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Newest</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-text-secondary dark:text-gray-400">
                  <span className="material-symbols-outlined text-base">expand_more</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {products.map((product) => (
                <div key={product.id} className="group relative flex flex-col overflow-hidden rounded-xl border border-border-color/50 bg-white/50 transition-shadow hover:shadow-lg dark:border-gray-800 dark:bg-background-dark/50">
                  <Link href={`/shop/product/${product.id}`} className="block">
                    <img className="h-64 w-full object-cover transition-transform duration-300 group-hover:scale-105" alt={`Product image of ${product.name}`} src={product.image} />
                  </Link>
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="text-lg font-bold text-text-primary dark:text-background-light">{product.name}</h3>
                    <p className="mt-1 text-sm text-text-secondary dark:text-gray-400">{product.description}</p>
                    <p className="mt-1 text-xs text-text-secondary dark:text-gray-400">{product.tastingNotes}</p>
                    <div className="mt-auto pt-4">
                      <div className="flex flex-col gap-2">
                        <button className="flex h-10 w-full shrink-0 cursor-pointer items-center justify-center rounded-full bg-primary text-sm font-bold text-white transition-colors hover:bg-primary/90">Add to Cart - ${product.price.toFixed(2)}</button>
                        {product.subscribePrice && (
                          <button className="flex h-10 w-full shrink-0 cursor-pointer items-center justify-center rounded-full border border-border-color bg-transparent text-sm font-bold text-text-secondary transition-colors hover:bg-black/5 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-white/10">Subscribe &amp; Save - ${product.subscribePrice.toFixed(2)}</button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-12 flex justify-center">
              <nav className="flex items-center gap-2">
                <a className="inline-flex h-10 w-10 items-center justify-center rounded-full text-text-secondary hover:bg-black/5 dark:text-gray-400 dark:hover:bg-white/10" href="#"><span className="material-symbols-outlined">chevron_left</span></a>
                <a className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white" href="#">1</a>
                <a className="inline-flex h-10 w-10 items-center justify-center rounded-full text-text-secondary hover:bg-black/5 dark:text-gray-400 dark:hover:bg-white/10" href="#">2</a>
                <a className="inline-flex h-10 w-10 items-center justify-center rounded-full text-text-secondary hover:bg-black/5 dark:text-gray-400 dark:hover:bg-white/10" href="#">3</a>
                <span className="text-text-secondary dark:text-gray-400">...</span>
                <a className="inline-flex h-10 w-10 items-center justify-center rounded-full text-text-secondary hover:bg-black/5 dark:text-gray-400 dark:hover:bg-white/10" href="#">5</a>
                <a className="inline-flex h-10 w-10 items-center justify-center rounded-full text-text-secondary hover:bg-black/5 dark:text-gray-400 dark:hover:bg-white/10" href="#"><span className="material-symbols-outlined">chevron_right</span></a>
              </nav>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}