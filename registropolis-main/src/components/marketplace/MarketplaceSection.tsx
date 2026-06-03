import React, { useState } from 'react';
import { Search, Plus, Heart, MessageCircle, MapPin, CheckCircle2, Star, SlidersHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';
import CreateListingModal from '@/components/shared/CreateListingModal';
import { useUserListings } from '@/context/UserListingsContext';

const CATEGORIES = ['All', 'Electronics', 'Clothing', 'Home & Living', 'Sports', 'Vehicles', 'Books'];

const PRODUCTS = [
  { id:'1', title:'MacBook Pro 14"', price:1850, originalPrice:2499, condition:'Like New', location:'San Francisco, CA', seller:'Alex K.', sellerRating:4.9, verified:true, category:'Electronics', saved:false, timeAgo:'2h ago', image:'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80' },
  { id:'2', title:'Sony WH-1000XM5 Headphones', price:220, originalPrice:380, condition:'Good', location:'Austin, TX', seller:'Maria S.', sellerRating:4.7, verified:true, category:'Electronics', saved:true, timeAgo:'5h ago', image:'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80' },
  { id:'3', title:'Nike Air Jordan 1 Retro', price:340, originalPrice:180, condition:'New', location:'New York, NY', seller:'James R.', sellerRating:5.0, verified:true, category:'Clothing', saved:false, timeAgo:'1d ago', image:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80' },
  { id:'4', title:'Canon EOS R6 Camera', price:1600, originalPrice:2200, condition:'Good', location:'Seattle, WA', seller:'Priya M.', sellerRating:4.8, verified:false, category:'Electronics', saved:false, timeAgo:'3d ago', image:'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80' },
  { id:'5', title:'Vintage Leather Watch', price:480, originalPrice:780, condition:'Like New', location:'Chicago, IL', seller:'Tom B.', sellerRating:4.6, verified:true, category:'Clothing', saved:true, timeAgo:'1d ago', image:'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80' },
  { id:'6', title:'Velvet Accent Sofa', price:890, originalPrice:1400, condition:'Good', location:'Miami, FL', seller:'Clara N.', sellerRating:4.9, verified:true, category:'Home & Living', saved:false, timeAgo:'2d ago', image:'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80' },
  { id:'7', title:'Trek Carbon Road Bike', price:1200, originalPrice:2100, condition:'Good', location:'Portland, OR', seller:'Dan W.', sellerRating:4.8, verified:false, category:'Sports', saved:false, timeAgo:'4d ago', image:'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80' },
  { id:'8', title:'Designer Leather Handbag', price:420, originalPrice:950, condition:'Like New', location:'Los Angeles, CA', seller:'Sophie T.', sellerRating:4.7, verified:true, category:'Clothing', saved:true, timeAgo:'6h ago', image:'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80' },
];

const COND: Record<string,{ bg:string; text:string; border:string }> = {
  'New':      { bg:'#F0FDF4', text:'#15803D', border:'#BBF7D0' },
  'Like New': { bg:'#EFF6FF', text:'#1D4ED8', border:'#BFDBFE' },
  'Good':     { bg:'#FFFBEB', text:'#B45309', border:'#FDE68A' },
  'Fair':     { bg:'#FFF7ED', text:'#C2410C', border:'#FED7AA' },
};

const PLACEHOLDER_IMG = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80';

export default function MarketplaceSection() {
  const [activeCat, setActiveCat] = useState('All');
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const { getListingsForSection, addListing } = useUserListings();
  const userListings = getListingsForSection('marketplace');
  const [savedMap, setSavedMap] = useState<Record<string,boolean>>(Object.fromEntries(PRODUCTS.map(p=>[p.id,p.saved])));

  const allProducts = [...userListings, ...PRODUCTS];
  const filtered = allProducts.filter(p =>
    (activeCat === 'All' || p.category === activeCat) &&
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleNewListing = (data: any) => {
    const item = {
      id: `u_${Date.now()}`,
      title: data.title || 'Untitled',
      price: Number(data.price) || 0,
      originalPrice: Number(data.originalPrice) || 0,
      condition: data.condition || 'Good',
      category: data.category || 'Other',
      location: data.location || 'Your Location',
      seller: 'You',
      sellerRating: 5.0,
      verified: false,
      saved: false,
      timeAgo: 'just now',
      image: data.imageUrl || PLACEHOLDER_IMG,
    };
    addListing('marketplace', item);
    setSavedMap(prev => ({ ...prev, [item.id]: false }));
  };

  return (
    <div className="section-padding space-y-6">
      {/* Header */}
      <div className="section-header">
        <div>
          <div className="gold-accent mb-3" />
          <h1 className="text-2xl font-bold" style={{ color:'#0F1923', letterSpacing:'-0.03em' }}>Marketplace</h1>
          <p className="text-sm mt-1" style={{ color:'#6E7A8A' }}>Discover curated deals from your community</p>
        </div>
        <button
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all"
          style={{ backgroundColor:'#1A3353', color:'#ffffff' }}
          onClick={() => setShowModal(true)}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.backgroundColor='#142842'; (e.currentTarget as HTMLElement).style.boxShadow='0 4px 14px rgba(26,51,83,0.25)'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor='#1A3353'; (e.currentTarget as HTMLElement).style.boxShadow=''; }}
        >
          <Plus size={15} strokeWidth={2.5} /> List an Item
        </button>
        <CreateListingModal type="marketplace" open={showModal} onClose={() => setShowModal(false)} onSubmit={handleNewListing} />
      </div>

      {/* Search + filter row */}
      <div className="flex gap-3 flex-col sm:flex-row">
        <div className="relative flex-1 max-w-lg">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none" style={{ color:'#6E7A8A' }} />
          <input
            value={search} onChange={e=>setSearch(e.target.value)}
            placeholder="Search marketplace…"
            className="w-full pl-10 pr-4 h-10 rounded-xl text-sm transition-shadow focus:outline-none focus:ring-2"
            style={{ backgroundColor:'#ffffff', border:'1px solid #E8E2D8', color:'#0F1923', '--tw-ring-color':'#C9A96E' } as React.CSSProperties}
          />
        </div>
        <button
          className="flex items-center gap-2 px-4 h-10 rounded-xl text-sm font-medium transition-colors"
          style={{ backgroundColor:'#ffffff', border:'1px solid #E8E2D8', color:'#6E7A8A' }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor='#C9A96E'; (e.currentTarget as HTMLElement).style.color='#C9A96E'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor='#E8E2D8'; (e.currentTarget as HTMLElement).style.color='#6E7A8A'; }}
        >
          <SlidersHorizontal size={14} /> Filters
        </button>
      </div>

      {/* Categories */}
      <div className="flex gap-2 flex-wrap">
        {CATEGORIES.map(cat => (
          <button key={cat} onClick={()=>setActiveCat(cat)} className={cn('chip', activeCat===cat ? 'chip-active' : 'chip-default')}>
            {cat}
          </button>
        ))}
      </div>

      <p className="text-xs font-medium" style={{ color:'#6E7A8A' }}>{filtered.length} items</p>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map(p => {
          const cond = COND[p.condition] ?? { bg:'#F5F2EC', text:'#6E7A8A', border:'#E8E2D8' };
          const discount = p.originalPrice > p.price ? Math.round((1 - p.price / p.originalPrice) * 100) : 0;
          return (
            <div key={p.id} className="card-premium group cursor-pointer overflow-hidden">
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden" style={{ backgroundColor:'#F5F2EC' }}>
                <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                {discount > 0 && (
                  <div className="absolute top-3 left-3">
                    <span className="text-[11px] font-bold px-2 py-1 rounded-lg" style={{ backgroundColor:'#C9A96E', color:'#0F1923' }}>
                      −{discount}%
                    </span>
                  </div>
                )}
                <button
                  onClick={e=>{e.stopPropagation(); setSavedMap(s=>({...s,[p.id]:!s[p.id]}));}}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-colors"
                  style={{ backgroundColor:'rgba(255,255,255,0.96)', boxShadow:'0 1px 4px rgba(15,25,35,0.12)' }}
                >
                  <Heart size={14} className={savedMap[p.id] ? 'fill-red-500 text-red-500' : ''} style={{ color: savedMap[p.id] ? undefined : '#6E7A8A' }} />
                </button>
                {p.verified && (
                  <div className="absolute bottom-3 left-3 flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold" style={{ backgroundColor:'rgba(255,255,255,0.96)', color:'#1A3353' }}>
                    <CheckCircle2 size={11} style={{ color:'#C9A96E' }} /> Verified
                  </div>
                )}
              </div>

              {/* Body */}
              <div className="p-4">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-semibold text-sm leading-tight flex-1 line-clamp-2" style={{ color:'#0F1923' }}>{p.title}</h3>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md border flex-shrink-0" style={{ backgroundColor:cond.bg, color:cond.text, borderColor:cond.border }}>
                    {p.condition}
                  </span>
                </div>
                <div className="flex items-baseline gap-2 mb-3">
                  <span className="text-lg font-bold" style={{ color:'#0F1923' }}>${p.price.toLocaleString()}</span>
                  {p.originalPrice > p.price && <span className="text-sm line-through" style={{ color:'#6E7A8A' }}>${p.originalPrice.toLocaleString()}</span>}
                </div>
                <div className="flex items-center gap-1 text-xs mb-3" style={{ color:'#6E7A8A' }}>
                  <MapPin size={11} className="shrink-0" />
                  <span className="truncate">{p.location}</span>
                  <span className="ml-auto shrink-0">{p.timeAgo}</span>
                </div>
                <div className="flex items-center justify-between pt-3" style={{ borderTop:'1px solid #E8E2D8' }}>
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold" style={{ backgroundColor:'#1A3353', color:'#C9A96E' }}>
                      {p.seller[0]}
                    </div>
                    <div>
                      <p className="text-xs font-semibold leading-none" style={{ color:'#0F1923' }}>{p.seller}</p>
                      <div className="flex items-center gap-0.5 mt-0.5">
                        <Star size={10} className="fill-amber-400 text-amber-400" />
                        <span className="text-[10px]" style={{ color:'#6E7A8A' }}>{p.sellerRating}</span>
                      </div>
                    </div>
                  </div>
                  <button
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
                    style={{ backgroundColor:'#F0EBE1', color:'#1A3353', border:'1px solid #E8D9BC' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.backgroundColor='#1A3353'; (e.currentTarget as HTMLElement).style.color='#ffffff'; (e.currentTarget as HTMLElement).style.borderColor='#1A3353'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor='#F0EBE1'; (e.currentTarget as HTMLElement).style.color='#1A3353'; (e.currentTarget as HTMLElement).style.borderColor='#E8D9BC'; }}
                  >
                    <MessageCircle size={11} /> Chat
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <div className="empty-state-icon"><Search size={26} style={{ color:'#6E7A8A' }} /></div>
          <h3 className="font-semibold mb-1" style={{ color:'#0F1923' }}>No results found</h3>
          <p className="text-sm" style={{ color:'#6E7A8A' }}>Try a different search or category</p>
        </div>
      )}
    </div>
  );
}
