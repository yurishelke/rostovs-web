'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { use } from 'react';

// Define the product type
interface Product {
  id: number;
  name: string;
  description: string;
  tastingNotes: string;
  price: number;
  subscribePrice?: number;
  image: string;
  images?: string[];
  organic?: boolean;
  fairTrade?: boolean;
  roast?: string;
  origin?: string;
  sustainability?: string;
}

// Mock product data - in a real app this would come from an API
const getProductData = (id: string): Product | null => {
  const products: Product[] = [
    {
      id: 1,
      name: "Ethiopia Yirgacheffe",
      description: "Single Origin | Medium Roast",
      tastingNotes: "Bright, complex, and floral with notes of citrus and berry.",
      price: 18.50,
      subscribePrice: 15.72,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAl6WO-pAk_a2vQ2QtRc0mNlXy14A7IqnqXKfe7zqQiyaHgzHAIbmIaqrESe15t2wkWuwdd19wbMCQfNm6_ABWzYn6C79m34NaZnO63HKKb6K30JdN9ZBDimCw7BYiJ1r7nrhbwb0-ouZEmLmWBTFdJvd1RUurHWcX1gL0xYaSukZfqubQM1RFa_KtU7yyJe2Yb_JM93DNOjTslh2CuUPQ_ZmiYY8gQksS5j-VDgO3vv_0hplb_W6B8GVDZ-cre1BPHYB4Sy08U4OE",
      images: [
        "https://lh3.googleusercontent.com/aida-public/AB6AXuD8pKBUo7MjAQCPHf3e0uyX4anfeJTh1mEaHE6WlUZJGZ55OYRZOBd7IoT27Oex5Wti4lYawzhxdJ-qhMcAiX6U_cT4sHO6SebAGWWBP3pB7sGAaXPshnN5achBk-BBHIVFepHWPFPl74pYeoqXPaljwxMiehG8qYMyASe16v1jnfbHdYFm1IBXBOYSMnetw7rxUoJBLggX1dV11rdUmN2LCGVr_S7uEBdbMHXKrr56dCrI44AvVMEiDHDiYKbfdHA0I3t1eFsPyjs",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuA9pevOUAjdHRMy-XJVFRZfZSs_w6PwwqSNj4zuw0LfWIJTzxpTcO2KqHKVLxgHZSK4ROq70Gy7yl4HSFBEcekqRj30PXPe1RNIjTxlieKnKqJlXuE1IGg3oyigX29XJ6f7upmQVf49-kTZY2B0zFyrJ6S2nlBZoy6IUdekYeltXbJSTrjS454MbGMCPki6vSJrdzzA97S5Vvh6cHkPAFAGo0MO3ypsp-dg-PEJUR-xRy1UGZAexyWHcUXwxrFwYhIWX4LrBm-dYfM",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuA9WuqDsvGOmwDhW5ULUdRzWRu7Tf3wuCBKcs9oV_rSzc5m_69bsKJG8MSjHQJh8Pi865aRnA9FmIKkY7JEHMOJqLiSps-71WBb5aqUBN9IAeGeVSjEA8a0gB21Gha76RMUejxREHfuXKumP1mSYu4z6WX3fazINRSuP3-RydQWz2Pcr0Iykx0xXPhRFl07CQYeuG-adfafhOXbGK5b26Qkl9U6_4oiLhoK3WOTQl-SFfakt9xYauwr4TnrBfp7jTsX0w3m55sCu8o",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuA6xskt88gb2EcURCMLHdabt8UZujfQlnATBZLNmkvnyLse9S_U0voyZBBsfbKYXy5FvtZoYKgagfVNdh2hDQzW78lQVDXHggmvJDk5LL2HPvOinBs4wqnNu85K3wMQZH1vyB6Shf4Bbve0v7kwrkDqucKBcV1I78uV4i2fIdL-sRNv4D18ijHz7APlfeIJQyucy1X7Zb9tB9xpxzt4Avyp4DlWSvw85dTjljaEBW9rDHD084CcOYCGTIJ-3YQqPp4vU_IuV3NaIiA"
      ],
      organic: true,
      fairTrade: true,
      origin: "Yirgacheffe region, Ethiopia",
      sustainability: "Our Ethiopia Yirgacheffe is sourced directly from smallholder farmers in the Yirgacheffe region. We pay premium prices above market rates to support sustainable farming practices and community development. The coffee is grown under the shade of native trees, preserving biodiversity and supporting traditional cultivation methods."
    },
    {
      id: 2,
      name: "Colombia Supremo",
      description: "Single Origin | Medium Roast",
      tastingNotes: "Caramel, Citrus, Balanced",
      price: 18.00,
      subscribePrice: 15.30,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD-ZSRs35H5KlVcFFaiiYaktM4egcilNn-caGX8n292zpw236IOB-OHha-XAIqFgpsRcAN6u-M3TWQrI4FFWb2dIpfrswFvGykQ9y0CX9GH-i5omBuPqHajrGB314zzWeC24C8MUD-we9-GAAobaqAjdX8zvdIkVL74ZmttmwiPC1lXkujCFz051EJVTjiOGaIadAR1pp7wC6JRAaiJ4mDP03ikk26qgr9w_OB9XRQsD85B46pQIbJ6sUJJv6w_8JEPiovlf9_6Eb0",
      organic: true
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

  const productId = parseInt(id);
  const product = products.find(p => p.id === productId);
  return product || null;
};

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const unwrappedParams = use(params);
  const product = getProductData(unwrappedParams.id);
  
  // State for purchase options
  const [purchaseOption, setPurchaseOption] = useState<'onetime' | 'subscribe'>('onetime');
  const [grind, setGrind] = useState('Whole Bean');
  const [quantity, setQuantity] = useState(1);
  
  // State for tabs
  const [activeTab, setActiveTab] = useState<'description' | 'origin' | 'sustainability'>('description');

  // Handle quantity changes
  const increaseQuantity = () => setQuantity(q => q + 1);
  const decreaseQuantity = () => setQuantity(q => Math.max(1, q - 1));

  if (!product) {
    return (
      <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
        <header className="w-full border-b border-solid border-border-light dark:border-border-dark px-4 sm:px-6 lg:px-8 sticky top-0 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm z-50">
          <div className="max-w-7xl mx-auto flex items-center justify-between whitespace-nowrap py-3">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-3 text-text-light dark:text-text-dark">
                <span className="material-symbols-outlined text-primary text-3xl">eco</span>
                <Link href="/">
                  <h2 className="text-xl font-bold leading-tight tracking-tight cursor-pointer">Rostov&apos;s Coffee &amp; Tea</h2>
                </Link>
              </div>
              <nav className="hidden md:flex items-center gap-8">
                <Link className="text-sm font-medium leading-normal hover:text-primary dark:hover:text-primary transition-colors" href="#">Coffee</Link>
                <Link className="text-sm font-medium leading-normal hover:text-primary dark:hover:text-primary transition-colors" href="#">Tea</Link>
                <Link className="text-sm font-medium leading-normal hover:text-primary dark:hover:text-primary transition-colors" href="#">Subscriptions</Link>
                <Link className="text-sm font-medium leading-normal hover:text-primary dark:hover:text-primary transition-colors" href="#">About Us</Link>
              </nav>
            </div>
            <div className="flex flex-1 justify-end items-center gap-4">
              <button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full size-10 hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
                <span className="material-symbols-outlined">search</span>
              </button>
              <button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full size-10 hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
                <span className="material-symbols-outlined">favorite</span>
              </button>
              <button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full size-10 hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
                <span className="material-symbols-outlined">shopping_bag</span>
              </button>
              <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10" data-alt="User profile picture" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBX4kbEWyaboXqOOcY1ELzM-Zg-T8PwlHUXOYINYBRtm_uHAyuCsy7evmcpX6cGD5y21FnDqZnuUD7H-uCmpge1tbWrDN-MIzt5KjdGlleJvBo8BAQ45zi97FTS0iFtbt-NQFwg7LgU6lyMpCdP7Ysh9XoDxiphiGZCtSOjNSwitcgMUdcHAhCFf_-f_3k2SlXeGAdaR2qm71aoLHYq2MFUcV7KnwZlfbTAiHTn8J_8sY9Wuc8XzAoHc_OqY4iILFXr2btgciSRc1s")' }}></div>
            </div>
          </div>
        </header>
        <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold">Product not found</h1>
            <Link href="/shop" className="text-primary hover:underline mt-4 inline-block">
              Back to Shop
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
      <header className="w-full border-b border-solid border-border-light dark:border-border-dark px-4 sm:px-6 lg:px-8 sticky top-0 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between whitespace-nowrap py-3">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3 text-text-light dark:text-text-dark">
              <span className="material-symbols-outlined text-primary text-3xl">eco</span>
              <Link href="/">
                <h2 className="text-xl font-bold leading-tight tracking-tight cursor-pointer">Rostov&apos;s Coffee &amp; Tea</h2>
              </Link>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <Link className="text-sm font-medium leading-normal hover:text-primary dark:hover:text-primary transition-colors" href="#">Coffee</Link>
              <Link className="text-sm font-medium leading-normal hover:text-primary dark:hover:text-primary transition-colors" href="#">Tea</Link>
              <Link className="text-sm font-medium leading-normal hover:text-primary dark:hover:text-primary transition-colors" href="#">Subscriptions</Link>
              <Link className="text-sm font-medium leading-normal hover:text-primary dark:hover:text-primary transition-colors" href="#">About Us</Link>
            </nav>
          </div>
          <div className="flex flex-1 justify-end items-center gap-4">
            <button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full size-10 hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
              <span className="material-symbols-outlined">search</span>
            </button>
            <button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full size-10 hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
              <span className="material-symbols-outlined">favorite</span>
            </button>
            <button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full size-10 hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
              <span className="material-symbols-outlined">shopping_bag</span>
            </button>
            <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10" data-alt="User profile picture" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBX4kbEWyaboXqOOcY1ELzM-Zg-T8PwlHUXOYINYBRtm_uHAyuCsy7evmcpX6cGD5y21FnDqZnuUD7H-uCmpge1tbWrDN-MIzt5KjdGlleJvBo8BAQ45zi97FTS0iFtbt-NQFwg7LgU6lyMpCdP7Ysh9XoDxiphiGZCtSOjNSwitcgMUdcHAhCFf_-f_3k2SlXeGAdaR2qm71aoLHYq2MFUcV7KnwZlfbTAiHTn8J_8sY9Wuc8XzAoHc_OqY4iILFXr2btgciSRc1s")' }}></div>
          </div>
        </div>
      </header>
      
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
        {/* Breadcrumbs */}
        <div className="flex flex-wrap gap-2 mb-8">
          <Link className="text-sm font-medium leading-normal text-text-light/70 dark:text-text-dark/70 hover:text-primary dark:hover:text-primary" href="/">Home</Link>
          <span className="text-sm font-medium leading-normal text-text-light/70 dark:text-text-dark/70">/</span>
          <Link className="text-sm font-medium leading-normal text-text-light/70 dark:text-text-dark/70 hover:text-primary dark:hover:text-primary" href="/shop">Coffee</Link>
          <span className="text-sm font-medium leading-normal text-text-light/70 dark:text-text-dark/70">/</span>
          <span className="text-sm font-medium leading-normal text-text-light dark:text-text-dark">{product.name}</span>
        </div>
        
        {/* Product Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
          {/* Product Images */}
          <div className="flex flex-col gap-4">
            <div 
              className="w-full bg-center bg-no-repeat aspect-[4/3] bg-cover rounded-xl" 
              data-alt={`A beautifully packaged bag of ${product.name} coffee beans.`}
              style={{ backgroundImage: `url("${product.image}")` }}
            ></div>
            
            {product.images && (
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((img, index) => (
                  <div 
                    key={index}
                    className={`w-full bg-center bg-no-repeat aspect-square bg-cover rounded-lg ${index === 0 ? 'border-2 border-primary' : ''}`}
                    data-alt={`Product image ${index + 1}`}
                    style={{ backgroundImage: `url("${img}")` }}
                  ></div>
                ))}
              </div>
            )}
          </div>
          
          {/* Product Details */}
          <div className="flex flex-col">
            {/* Tags */}
            <div className="flex items-center gap-3 mb-3">
              {product.organic && (
                <span className="inline-block py-1 px-3 rounded-full bg-highlight/30 text-primary dark:text-highlight text-xs font-bold">ORGANIC</span>
              )}
              {product.fairTrade && (
                <span className="inline-block py-1 px-3 rounded-full bg-highlight/30 text-primary dark:text-highlight text-xs font-bold">FAIR TRADE</span>
              )}
            </div>
            
            {/* Title and Description */}
            <h1 className="text-4xl lg:text-5xl font-black leading-tight tracking-tighter mb-2">{product.name}</h1>
            <p className="text-text-light/80 dark:text-text-dark/80 mb-6">{product.tastingNotes}</p>
            
            {/* Purchase Options */}
            <div className="border-y border-border-light dark:border-border-dark py-6 mb-6">
              <div className="space-y-4">
                <label 
                  className={`flex items-center p-4 rounded-lg cursor-pointer ${purchaseOption === 'onetime' ? 'border-2 border-primary bg-primary/5' : 'border border-border-light dark:border-border-dark hover:border-primary/70 transition-colors'}`}
                  onClick={() => setPurchaseOption('onetime')}
                >
                  <input 
                    checked={purchaseOption === 'onetime'} 
                    className="form-radio text-primary focus:ring-primary" 
                    name="purchase-option" 
                    type="radio" 
                    value="onetime"
                    onChange={() => setPurchaseOption('onetime')}
                  />
                  <div className="ml-4 flex-grow">
                    <span className="font-bold text-lg text-primary">One-time Purchase</span>
                    <p className="text-text-light/90 dark:text-text-dark/90 text-2xl font-bold mt-1">${product.price.toFixed(2)}</p>
                  </div>
                </label>
                
                {product.subscribePrice && (
                  <label 
                    className={`flex items-center p-4 rounded-lg cursor-pointer ${purchaseOption === 'subscribe' ? 'border-2 border-primary bg-primary/5' : 'border border-border-light dark:border-border-dark hover:border-primary/70 transition-colors'}`}
                    onClick={() => setPurchaseOption('subscribe')}
                  >
                    <input 
                      checked={purchaseOption === 'subscribe'} 
                      className="form-radio text-primary focus:ring-primary" 
                      name="purchase-option" 
                      type="radio" 
                      value="subscribe"
                      onChange={() => setPurchaseOption('subscribe')}
                    />
                    <div className="ml-4 flex-grow">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-lg">Subscribe &amp; Save</span>
                        <span className="text-sm font-bold py-1 px-2.5 rounded-full bg-highlight/30 text-primary dark:text-highlight">SAVE 15%</span>
                      </div>
                      <p className="text-text-light/90 dark:text-text-dark/90 text-2xl font-bold mt-1">
                        ${product.subscribePrice.toFixed(2)} <span className="text-base font-normal text-text-light/70 dark:text-text-dark/70">/ month</span>
                      </p>
                    </div>
                  </label>
                )}
              </div>
            </div>
            
            {/* Grind and Quantity Options */}
            <div className="space-y-6 mb-8">
              <div className="flex justify-between items-center">
                <label className="font-bold" htmlFor="grind-select">Grind</label>
                <select 
                  className="w-1/2 rounded-lg border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark focus:ring-primary focus:border-primary" 
                  id="grind-select" 
                  name="grind"
                  value={grind}
                  onChange={(e) => setGrind(e.target.value)}
                >
                  <option>Whole Bean</option>
                  <option>French Press</option>
                  <option>Drip</option>
                  <option>Espresso</option>
                </select>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="font-bold">Quantity</span>
                <div className="flex items-center border border-border-light dark:border-border-dark rounded-lg">
                  <button 
                    aria-label="Decrease quantity" 
                    className="px-3 py-2 text-lg hover:bg-black/5 dark:hover:bg-white/10 rounded-l-md"
                    onClick={decreaseQuantity}
                  >-</button>
                  <span aria-live="polite" className="px-4 py-2 border-x border-border-light dark:border-border-dark">{quantity}</span>
                  <button 
                    aria-label="Increase quantity" 
                    className="px-3 py-2 text-lg hover:bg-black/5 dark:hover:bg-white/10 rounded-r-md"
                    onClick={increaseQuantity}
                  >+</button>
                </div>
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="space-y-4">
              <button className="flex w-full max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-14 bg-primary text-white gap-2 text-base font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-colors">
                <span className="material-symbols-outlined">add_shopping_cart</span>
                <span>Add to Cart</span>
              </button>
              
              {product.subscribePrice && (
                <button className="flex w-full max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-14 bg-secondary text-primary gap-2 text-base font-bold leading-normal tracking-[0.015em] hover:bg-secondary/90 transition-colors">
                  <span className="material-symbols-outlined">autorenew</span>
                  <span>Subscribe Now</span>
                </button>
              )}
              
              <div className="flex items-center justify-center p-3 rounded-lg bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-300">
                <span className="material-symbols-outlined mr-2">storefront</span>
                <p className="text-sm font-medium">Available for Local Pickup</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Product Description Tabs */}
        <div className="mt-16 lg:mt-24 border-t border-border-light dark:border-border-dark pt-12">
          <div className="flex border-b border-border-light dark:border-border-dark mb-8">
            <button 
              className={`py-3 px-5 text-lg font-bold ${activeTab === 'description' ? 'border-b-2 border-primary text-primary' : 'text-text-light/60 dark:text-text-dark/60 hover:text-primary'}`}
              onClick={() => setActiveTab('description')}
            >
              Description
            </button>
            <button 
              className={`py-3 px-5 text-lg font-medium ${activeTab === 'origin' ? 'border-b-2 border-primary text-primary' : 'text-text-light/60 dark:text-text-dark/60 hover:text-primary'}`}
              onClick={() => setActiveTab('origin')}
            >
              Origin &amp; Farm
            </button>
            <button 
              className={`py-3 px-5 text-lg font-medium ${activeTab === 'sustainability' ? 'border-b-2 border-primary text-primary' : 'text-text-light/60 dark:text-text-dark/60 hover:text-primary'}`}
              onClick={() => setActiveTab('sustainability')}
            >
              Sustainability
            </button>
          </div>
          
          <div className="prose prose-lg dark:prose-invert max-w-none text-text-light dark:text-text-dark">
            {activeTab === 'description' ? (
              <div>
                <p>Experience the exquisite and vibrant flavors of {product.name}, a world-renowned coffee celebrated for its bright, clean taste and distinct floral notes. Grown in the high-altitude, fertile lands, this single-origin coffee is a true delight for the senses.</p>
                <p>Our light roast profile brings out the bean's inherent complexity, revealing layers of lemon zest, sweet berry, and a delicate, tea-like finish. It's an exceptionally aromatic coffee that brews a beautifully balanced cup, perfect for pour-over, drip, or a bright, refreshing cold brew.</p>
              </div>
            ) : activeTab === 'origin' ? (
              <div>
                <p>{product.origin || "Information about the origin of this coffee will be available soon."}</p>
              </div>
            ) : (
              <div>
                <p>{product.sustainability || "Information about the sustainability practices for this product will be available soon."}</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}