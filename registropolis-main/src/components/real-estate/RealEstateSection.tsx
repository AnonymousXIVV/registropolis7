import React, { useState } from 'react';
import { Search, Plus, Heart, MapPin, BedDouble, Bath, Maximize2, CheckCircle2, Phone, SlidersHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';
import CreateListingModal from '@/components/shared/CreateListingModal';
import { useUserListings } from '@/context/UserListingsContext';

const TYPES = ['All', 'Buy', 'Rent', 'Commercial'];
const BEDS = ['Any', '1+', '2+', '3+', '4+'];

const PROPERTIES = [
  { id:'1', mode:'Buy', title:'Modern Hillside Villa', address:'2847 Skyline Blvd, San Francisco, CA', price:3_250_000, priceDisplay:'$3.25M', beds:5, baths:4, sqft:4_200, agent:'Sarah Mitchell', agentImg:'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80', tag:'New Listing', image:'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80' },
  { id:'2', mode:'Buy', title:'Downtown Penthouse Condo', address:'1200 Market St #48, New York, NY', price:2_100_000, priceDisplay:'$2.1M', beds:3, baths:2.5, sqft:2_800, agent:'James Lee', agentImg:'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80', tag:'Hot Deal', image:'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80' },
  { id:'3', mode:'Rent', title:'Luxury 2BR Apartment', address:'850 Pine St #12, Chicago, IL', price:3_200, priceDisplay:'$3,200/mo', beds:2, baths:2, sqft:1_400, agent:'Emma Davis', agentImg:'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80', tag:'Available Now', image:'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80' },
  { id:'4', mode:'Buy', title:'Contemporary Family Home', address:'445 Oak Lane, Austin, TX', price:875_000, priceDisplay:'$875K', beds:4, baths:3, sqft:3_100, agent:'Carlos Rivera', agentImg:'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=200&q=80', tag:'Price Reduced', image:'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80' },
  { id:'5', mode:'Buy', title:'Coastal Modern Estate', address:'12 Ocean Drive, Miami, FL', price:4_800_000, priceDisplay:'$4.8M', beds:6, baths:5, sqft:6_500, agent:'Diana Prince', agentImg:'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80', tag:'Luxury', image:'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80' },
  { id:'6', mode:'Rent', title:'Studio Loft in Arts District', address:'330 Creative Ave, Los Angeles, CA', price:1_800, priceDisplay:'$1,800/mo', beds:1, baths:1, sqft:750, agent:'Kai Nakamura', agentImg:'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=200&q=80', tag:'Move-in Ready', image:'https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?auto=format&fit=crop&w=800&q=80' },
];

const TAG_STYLE: Record<string, { bg: string; text: string }> = {
  'New Listing':   { bg:'#EFF6FF', text:'#1D4ED8' },
  'Hot Deal':      { bg:'#FEF2F2', text:'#B91C1C' },
  'Price Reduced': { bg:'#FFFBEB', text:'#B45309' },
  'Available Now': { bg:'#F0FDF4', text:'#15803D' },
  'Luxury':        { bg:'#F5F3FF', text:'#6D28D9' },
  'Move-in Ready': { bg:'#F0FDFA', text:'#0F766E' },
};

const RE_PLACEHOLDER = 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80';

export default function RealEstateSection() {
  const [mode, setMode] = useState('All');
  const [activeBeds, setActiveBeds] = useState('Any');
  const [search, setSearch] = useState('');
  const [saved, setSaved] = useState<Set<string>>(new Set());
  const [showModal, setShowModal] = useState(false);
  const { getListingsForSection, addListing } = useUserListings();
  const userListings = getListingsForSection('real-estate');

  const allProperties = [...userListings, ...PROPERTIES];
  const filtered = allProperties.filter(p =>
    (mode === 'All' || p.mode === mode) &&
    (activeBeds === 'Any' || p.beds >= parseInt(activeBeds)) &&
    (p.title.toLowerCase().includes(search.toLowerCase()) || p.address.toLowerCase().includes(search.toLowerCase()))
  );

  const handleNewListing = (data: any) => {
    const price = Number(data.price) || 0;
    const isRent = data.mode === 'Rent';
    const property = {
      id: `u_${Date.now()}`,
      mode: data.mode || 'Buy',
      title: data.title || 'Untitled Property',
      address: data.address || 'Address TBD',
      price,
      priceDisplay: isRent
        ? `$${price.toLocaleString()}/mo`
        : price >= 1_000_000
          ? `$${(price / 1_000_000).toFixed(1)}M`
          : `$${price.toLocaleString()}`,
      beds: Number(data.beds) || 0,
      baths: Number(data.baths) || 0,
      sqft: Number(data.sqft) || 0,
      agent: data.agent || 'You',
      agentImg: '',
      tag: 'New Listing',
      image: RE_PLACEHOLDER,
    };
    addListing('real-estate', property);
  };

  return (
    <div className="section-padding space-y-6">
      {/* Header */}
      <div className="section-header">
        <div>
          <div className="gold-accent mb-3" />
          <h1 className="text-2xl font-bold" style={{ color:'#0F1923', letterSpacing:'-0.03em' }}>Real Estate</h1>
          <p className="text-sm mt-1" style={{ color:'#6E7A8A' }}>Residential and commercial listings with licensed agents</p>
        </div>
        <button
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all"
          style={{ backgroundColor:'#1A3353', color:'#ffffff' }}
          onClick={() => setShowModal(true)}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.backgroundColor='#142842'; (e.currentTarget as HTMLElement).style.boxShadow='0 4px 14px rgba(26,51,83,0.25)'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor='#1A3353'; (e.currentTarget as HTMLElement).style.boxShadow=''; }}
        >
          <Plus size={15} strokeWidth={2.5} /> List Property
        </button>
      </div>

      {/* Search */}
      <div className="flex gap-3 flex-col sm:flex-row">
        <div className="relative flex-1 max-w-lg">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none" style={{ color:'#6E7A8A' }} />
          <input
            value={search} onChange={e=>setSearch(e.target.value)}
            placeholder="Search by address, city, or listing…"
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

      {/* Filter row */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex gap-2">
          {TYPES.map(t => (
            <button key={t} onClick={()=>setMode(t)} className={cn('chip', mode===t ? 'chip-active' : 'chip-default')}>
              {t}
            </button>
          ))}
        </div>
        <div className="h-5 w-px" style={{ backgroundColor:'#E8E2D8' }} />
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium" style={{ color:'#6E7A8A' }}>Beds:</span>
          {BEDS.map(b => (
            <button key={b} onClick={()=>setActiveBeds(b)} className={cn('chip text-xs px-2.5 py-1', activeBeds===b ? 'chip-active' : 'chip-default')}>
              {b}
            </button>
          ))}
        </div>
      </div>

      <p className="text-xs font-medium" style={{ color:'#6E7A8A' }}>{filtered.length} properties</p>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map(p => {
          const tagStyle = TAG_STYLE[p.tag] ?? { bg:'#F5F2EC', text:'#6E7A8A' };
          return (
            <div key={p.id} className="card-premium group cursor-pointer overflow-hidden">
              {/* Image */}
              <div className="relative h-52 overflow-hidden" style={{ backgroundColor:'#F5F2EC' }}>
                <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />

                {/* Overlaid badges */}
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-lg" style={{ backgroundColor:tagStyle.bg, color:tagStyle.text }}>
                    {p.tag}
                  </span>
                </div>
                <span
                  className="absolute top-3 right-10 text-[11px] font-semibold px-2.5 py-1 rounded-lg"
                  style={{
                    backgroundColor: p.mode === 'Rent' ? '#EFF6FF' : '#0F1923',
                    color: p.mode === 'Rent' ? '#1D4ED8' : '#ffffff',
                  }}
                >
                  For {p.mode}
                </span>
                {/* Save */}
                <button
                  onClick={e=>{e.stopPropagation(); setSaved(s=>{const n=new Set(s); n.has(p.id)?n.delete(p.id):n.add(p.id); return n;});}}
                  className="absolute top-3 right-3 w-7 h-7 rounded-full flex items-center justify-center"
                  style={{ backgroundColor:'rgba(255,255,255,0.96)', boxShadow:'0 1px 4px rgba(15,25,35,0.12)' }}
                >
                  <Heart size={13} style={{ color: saved.has(p.id) ? undefined : '#6E7A8A' }} className={saved.has(p.id) ? 'fill-red-500 text-red-500' : ''} />
                </button>
              </div>

              {/* Body */}
              <div className="p-4 space-y-3">
                <div>
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-semibold text-sm leading-tight" style={{ color:'#0F1923' }}>{p.title}</h3>
                    <span className="text-base font-bold shrink-0" style={{ color:'#C9A96E' }}>{p.priceDisplay}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs" style={{ color:'#6E7A8A' }}>
                    <MapPin size={11} className="shrink-0" />
                    <span className="truncate">{p.address}</span>
                  </div>
                </div>

                {/* Specs */}
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1.5 text-sm font-medium" style={{ color:'#0F1923' }}>
                    <BedDouble size={14} style={{ color:'#6E7A8A' }} />{p.beds}
                  </span>
                  <span className="flex items-center gap-1.5 text-sm font-medium" style={{ color:'#0F1923' }}>
                    <Bath size={14} style={{ color:'#6E7A8A' }} />{p.baths}
                  </span>
                  <span className="flex items-center gap-1.5 text-sm font-medium" style={{ color:'#0F1923' }}>
                    <Maximize2 size={14} style={{ color:'#6E7A8A' }} />{p.sqft.toLocaleString()} ft²
                  </span>
                </div>

                {/* Agent */}
                <div className="flex items-center justify-between pt-3" style={{ borderTop:'1px solid #E8E2D8' }}>
                  <div className="flex items-center gap-2">
                    <img src={p.agentImg} alt={p.agent} className="w-7 h-7 rounded-full object-cover" style={{ border:'2px solid #E8E2D8' }} />
                    <div>
                      <p className="text-xs font-semibold leading-none mb-0.5" style={{ color:'#0F1923' }}>{p.agent}</p>
                      <div className="flex items-center gap-0.5">
                        <CheckCircle2 size={10} style={{ color:'#C9A96E' }} />
                        <span className="text-[10px]" style={{ color:'#6E7A8A' }}>Licensed Agent</span>
                      </div>
                    </div>
                  </div>
                  <button
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
                    style={{ backgroundColor:'#F0EBE1', color:'#1A3353', border:'1px solid #E8D9BC' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.backgroundColor='#1A3353'; (e.currentTarget as HTMLElement).style.color='#ffffff'; (e.currentTarget as HTMLElement).style.borderColor='#1A3353'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor='#F0EBE1'; (e.currentTarget as HTMLElement).style.color='#1A3353'; (e.currentTarget as HTMLElement).style.borderColor='#E8D9BC'; }}
                  >
                    <Phone size={11} /> Contact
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
          <h3 className="font-semibold mb-1" style={{ color:'#0F1923' }}>No properties found</h3>
          <p className="text-sm" style={{ color:'#6E7A8A' }}>Adjust your filters to see more listings</p>
        </div>
      )}
      <CreateListingModal type="real-estate" open={showModal} onClose={() => setShowModal(false)} onSubmit={handleNewListing} />
    </div>
  );
}
