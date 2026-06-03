import React, { useState } from 'react';
import { Search, Plus, Heart, MapPin, Gauge, Calendar, Fuel, MessageCircle, CheckCircle2, SlidersHorizontal, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import CreateListingModal from '@/components/shared/CreateListingModal';
import { useUserListings } from '@/context/UserListingsContext';

const CATEGORIES = ['All', 'Cars', 'Motorcycles', 'Trucks & Vans', 'SUVs', 'Electric'];

const VEHICLES = [
  { id:'1', title:'2023 Tesla Model S Plaid', category:'Cars', electric:true, price:89_900, mileage:'4,200 mi', year:2023, fuel:'Electric', transmission:'Auto', color:'Pearl White', location:'San Francisco, CA', condition:'Like New', seller:'TechSales Inc.', verified:true, image:'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80' },
  { id:'2', title:'2021 Ducati Panigale V4', category:'Motorcycles', electric:false, price:24_500, mileage:'8,100 mi', year:2021, fuel:'Petrol', transmission:'Manual', color:'Ducati Red', location:'Los Angeles, CA', condition:'Good', seller:'MotoWorld', verified:true, image:'https://images.unsplash.com/photo-1558618047-f9ad0c2d2c47?auto=format&fit=crop&w=800&q=80' },
  { id:'3', title:'2022 Range Rover Sport SE', category:'SUVs', electric:false, price:72_000, mileage:'18,500 mi', year:2022, fuel:'Diesel', transmission:'Auto', color:'Santorini Black', location:'New York, NY', condition:'Excellent', seller:'LuxuryDrive', verified:true, image:'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=800&q=80' },
  { id:'4', title:'2023 Ford F-150 Raptor', category:'Trucks & Vans', electric:false, price:64_500, mileage:'11,000 mi', year:2023, fuel:'Petrol', transmission:'Auto', color:'Velocity Blue', location:'Austin, TX', condition:'Good', seller:'TexasTrucks', verified:false, image:'https://images.unsplash.com/photo-1577705998148-6188b8c07bb7?auto=format&fit=crop&w=800&q=80' },
  { id:'5', title:'2022 Porsche 911 GT3 RS', category:'Cars', electric:false, price:215_000, mileage:'2,800 mi', year:2022, fuel:'Petrol', transmission:'PDK', color:'Python Green', location:'Miami, FL', condition:'Like New', seller:'SportsCar Elite', verified:true, image:'https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=800&q=80' },
  { id:'6', title:'2024 Rivian R1T Adventure', category:'Electric', electric:true, price:74_900, mileage:'1,200 mi', year:2024, fuel:'Electric', transmission:'Auto', color:'Forest Green', location:'Seattle, WA', condition:'New', seller:'GreenDrive Co.', verified:true, image:'https://images.unsplash.com/photo-1474552226712-ac0f0961a954?auto=format&fit=crop&w=800&q=80' },
  { id:'7', title:'2020 BMW M3 Competition', category:'Cars', electric:false, price:58_000, mileage:'32,000 mi', year:2020, fuel:'Petrol', transmission:'Manual', color:'Isle of Man Blue', location:'Chicago, IL', condition:'Good', seller:'BavMotors', verified:true, image:'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80' },
  { id:'8', title:'2023 Harley-Davidson Road King', category:'Motorcycles', electric:false, price:21_000, mileage:'5,500 mi', year:2023, fuel:'Petrol', transmission:'Manual', color:'Vivid Black', location:'Nashville, TN', condition:'Excellent', seller:'HOG Nation', verified:false, image:'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=800&q=80' },
];

const COND: Record<string,{ bg:string; text:string; border:string }> = {
  'New':      { bg:'#F0FDF4', text:'#15803D', border:'#BBF7D0' },
  'Like New': { bg:'#EFF6FF', text:'#1D4ED8', border:'#BFDBFE' },
  'Excellent':{ bg:'#F5F3FF', text:'#6D28D9', border:'#DDD6FE' },
  'Good':     { bg:'#FFFBEB', text:'#B45309', border:'#FDE68A' },
};

const VEH_PLACEHOLDER = 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80';

export default function TransportSection() {
  const [activeCat, setActiveCat] = useState('All');
  const [search, setSearch] = useState('');
  const [saved, setSaved] = useState<Set<string>>(new Set());
  const [showModal, setShowModal] = useState(false);
  const { getListingsForSection, addListing } = useUserListings();
  const userListings = getListingsForSection('transport');

  const allVehicles = [...userListings, ...VEHICLES];
  const filtered = allVehicles.filter(v =>
    (activeCat === 'All' || v.category === activeCat || (activeCat === 'Electric' && v.electric)) &&
    v.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleNewListing = (data: any) => {
    const vehicle = {
      id: `u_${Date.now()}`,
      title: data.title || 'Untitled Vehicle',
      category: data.category || 'Cars',
      electric: data.electric || data.fuel === 'Electric',
      price: Number(data.price) || 0,
      mileage: data.mileage || 'N/A',
      year: Number(data.year) || new Date().getFullYear(),
      fuel: data.fuel || 'Petrol',
      transmission: data.transmission || 'Auto',
      color: 'N/A',
      location: data.location || 'Your Location',
      condition: data.condition || 'Good',
      seller: 'You',
      verified: false,
      image: VEH_PLACEHOLDER,
    };
    addListing('transport', vehicle);
  };

  return (
    <div className="section-padding space-y-6">
      {/* Header */}
      <div className="section-header">
        <div>
          <div className="gold-accent mb-3" />
          <h1 className="text-2xl font-bold" style={{ color:'#0F1923', letterSpacing:'-0.03em' }}>Transport</h1>
          <p className="text-sm mt-1" style={{ color:'#6E7A8A' }}>Premium vehicles from verified sellers</p>
        </div>
        <button
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all"
          style={{ backgroundColor:'#1A3353', color:'#ffffff' }}
          onClick={() => setShowModal(true)}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.backgroundColor='#142842'; (e.currentTarget as HTMLElement).style.boxShadow='0 4px 14px rgba(26,51,83,0.25)'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor='#1A3353'; (e.currentTarget as HTMLElement).style.boxShadow=''; }}
        >
          <Plus size={15} strokeWidth={2.5} /> List a Vehicle
        </button>
      </div>

      {/* Search */}
      <div className="flex gap-3 flex-col sm:flex-row">
        <div className="relative flex-1 max-w-lg">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none" style={{ color:'#6E7A8A' }} />
          <input
            value={search} onChange={e=>setSearch(e.target.value)}
            placeholder="Search makes, models, year…"
            className="w-full pl-10 pr-4 h-10 rounded-xl text-sm focus:outline-none focus:ring-2"
            style={{ backgroundColor:'#ffffff', border:'1px solid #E8E2D8', color:'#0F1923' }}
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

      <p className="text-xs font-medium" style={{ color:'#6E7A8A' }}>{filtered.length} vehicles listed</p>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map(v => {
          const cond = COND[v.condition] ?? { bg:'#F5F2EC', text:'#6E7A8A', border:'#E8E2D8' };
          return (
            <div key={v.id} className="card-premium group cursor-pointer overflow-hidden">
              {/* Image */}
              <div className="relative h-48 overflow-hidden" style={{ backgroundColor:'#F5F2EC' }}>
                <img src={v.image} alt={v.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />

                {/* Condition */}
                <div className="absolute top-3 left-3">
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-lg border" style={{ backgroundColor:cond.bg, color:cond.text, borderColor:cond.border, backdropFilter:'blur(4px)' }}>
                    {v.condition}
                  </span>
                </div>

                {v.electric && (
                  <div className="absolute top-3 right-10">
                    <span className="flex items-center gap-0.5 text-[10px] font-bold px-2 py-0.5 rounded-lg" style={{ backgroundColor:'#F0FDF4', color:'#15803D', border:'1px solid #BBF7D0' }}>
                      <Zap size={9} className="fill-current" /> EV
                    </span>
                  </div>
                )}

                <button
                  onClick={e=>{e.stopPropagation(); setSaved(s=>{const n=new Set(s); n.has(v.id)?n.delete(v.id):n.add(v.id); return n;});}}
                  className="absolute top-3 right-3 w-7 h-7 rounded-full flex items-center justify-center"
                  style={{ backgroundColor:'rgba(255,255,255,0.96)', boxShadow:'0 1px 4px rgba(15,25,35,0.12)' }}
                >
                  <Heart size={13} style={{ color: saved.has(v.id) ? undefined : '#6E7A8A' }} className={saved.has(v.id) ? 'fill-red-500 text-red-500' : ''} />
                </button>
              </div>

              {/* Body */}
              <div className="p-4 space-y-3">
                <div>
                  <h3 className="font-semibold text-sm leading-tight line-clamp-2 mb-1" style={{ color:'#0F1923' }}>{v.title}</h3>
                  <p className="text-xl font-bold" style={{ color:'#0F1923' }}>${v.price.toLocaleString()}</p>
                </div>

                {/* Specs */}
                <div className="grid grid-cols-2 gap-1.5 text-xs" style={{ color:'#6E7A8A' }}>
                  <span className="flex items-center gap-1"><Gauge size={11} className="shrink-0" />{v.mileage}</span>
                  <span className="flex items-center gap-1"><Calendar size={11} className="shrink-0" />{v.year}</span>
                  <span className="flex items-center gap-1"><Fuel size={11} className="shrink-0" />{v.fuel}</span>
                  <span className="flex items-center gap-1"><MapPin size={11} className="shrink-0" />{v.location.split(',')[1]?.trim() ?? v.location}</span>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-3" style={{ borderTop:'1px solid #E8E2D8' }}>
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold" style={{ backgroundColor:'#1A3353', color:'#C9A96E' }}>
                      {v.seller[0]}
                    </div>
                    <div>
                      <p className="text-xs font-semibold leading-none truncate max-w-[80px]" style={{ color:'#0F1923' }}>{v.seller}</p>
                      {v.verified && (
                        <div className="flex items-center gap-0.5 mt-0.5">
                          <CheckCircle2 size={10} style={{ color:'#C9A96E' }} />
                          <span className="text-[9px]" style={{ color:'#6E7A8A' }}>Verified</span>
                        </div>
                      )}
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
          <h3 className="font-semibold mb-1" style={{ color:'#0F1923' }}>No vehicles found</h3>
          <p className="text-sm" style={{ color:'#6E7A8A' }}>Try a different search or category</p>
        </div>
      )}
      <CreateListingModal type="transport" open={showModal} onClose={() => setShowModal(false)} onSubmit={handleNewListing} />
    </div>
  );
}
