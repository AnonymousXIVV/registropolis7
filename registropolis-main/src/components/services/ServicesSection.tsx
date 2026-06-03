import React, { useState } from 'react';
import { Search, Plus, Star, Clock, MessageCircle, MapPin, CheckCircle2, SlidersHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';
import CreateListingModal from '@/components/shared/CreateListingModal';
import { useUserListings } from '@/context/UserListingsContext';

const CATEGORIES = ['All', 'Home Repair', 'Cleaning', 'Design', 'Tutoring', 'Health', 'Tech Support'];

const SERVICES = [
  { id:'1', name:'Marcus Johnson', title:'Licensed Plumber & Handyman', category:'Home Repair', rating:4.9, reviews:127, rate:'$75/hr', location:'San Francisco, CA', available:true, jobs:340, verified:true, tags:['Plumbing','Electrical','Fixtures'], image:'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80' },
  { id:'2', name:'Sophia Chen', title:'Premium Interior Cleaning', category:'Cleaning', rating:5.0, reviews:89, rate:'$120/visit', location:'New York, NY', available:true, jobs:210, verified:true, tags:['Deep Clean','Move-in/out','Office'], image:'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=800&q=80' },
  { id:'3', name:'David Park', title:'Brand & Product Designer', category:'Design', rating:4.8, reviews:64, rate:'$95/hr', location:'Remote', available:true, jobs:180, verified:true, tags:['Branding','UI/UX','Figma'], image:'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?auto=format&fit=crop&w=800&q=80' },
  { id:'4', name:'Elena Rossi', title:'Private Chef & Catering', category:'Health', rating:4.9, reviews:55, rate:'$200/event', location:'Los Angeles, CA', available:false, jobs:95, verified:true, tags:['Italian','Catering','Meal Prep'], image:'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=800&q=80' },
  { id:'5', name:'Jordan Williams', title:'Certified Personal Trainer', category:'Health', rating:4.7, reviews:203, rate:'$80/session', location:'Chicago, IL', available:true, jobs:500, verified:false, tags:['Strength','HIIT','Nutrition'], image:'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80' },
  { id:'6', name:'Aria Patel', title:'Mathematics & SAT Tutor', category:'Tutoring', rating:5.0, reviews:148, rate:'$60/hr', location:'Boston, MA', available:true, jobs:290, verified:true, tags:['Calculus','SAT Prep','AP Math'], image:'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80' },
  { id:'7', name:'Ryan Thompson', title:'MacBook & PC Specialist', category:'Tech Support', rating:4.6, reviews:77, rate:'$70/hr', location:'Remote', available:true, jobs:160, verified:false, tags:['macOS','Windows','Networking'], image:'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80' },
  { id:'8', name:'Amara Osei', title:'Residential Electrician', category:'Home Repair', rating:4.9, reviews:112, rate:'$90/hr', location:'Seattle, WA', available:true, jobs:275, verified:true, tags:['Wiring','Panel Upgrades','EV Chargers'], image:'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=800&q=80' },
];

const SERVICE_PLACEHOLDER = 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80';

export default function ServicesSection() {
  const [activeCat, setActiveCat] = useState('All');
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const { getListingsForSection, addListing } = useUserListings();
  const userListings = getListingsForSection('service');

  const allServices = [...userListings, ...SERVICES];
  const filtered = allServices.filter(s =>
    (activeCat === 'All' || s.category === activeCat) &&
    (s.name.toLowerCase().includes(search.toLowerCase()) || s.title.toLowerCase().includes(search.toLowerCase()))
  );

  const handleNewListing = (data: any) => {
    const service = {
      id: `u_${Date.now()}`,
      name: data.name || 'You',
      title: data.title || 'Untitled Service',
      category: data.category || 'Other',
      rating: 5.0,
      reviews: 0,
      rate: data.rate || 'Contact for rate',
      location: data.location || 'Your Location',
      available: data.available !== false,
      jobs: 0,
      verified: false,
      tags: data.tags ? data.tags.split(',').map((t: string) => t.trim()).filter(Boolean) : [],
      image: SERVICE_PLACEHOLDER,
    };
    addListing('service', service);
  };

  return (
    <div className="section-padding space-y-6">
      {/* Header */}
      <div className="section-header">
        <div>
          <div className="gold-accent mb-3" />
          <h1 className="text-2xl font-bold" style={{ color:'#0F1923', letterSpacing:'-0.03em' }}>Professional Services</h1>
          <p className="text-sm mt-1" style={{ color:'#6E7A8A' }}>Verified professionals in your community</p>
        </div>
        <button
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all"
          style={{ backgroundColor:'#1A3353', color:'#ffffff' }}
          onClick={() => setShowModal(true)}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.backgroundColor='#142842'; (e.currentTarget as HTMLElement).style.boxShadow='0 4px 14px rgba(26,51,83,0.25)'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor='#1A3353'; (e.currentTarget as HTMLElement).style.boxShadow=''; }}
        >
          <Plus size={15} strokeWidth={2.5} /> Offer a Service
        </button>
      </div>

      {/* Search */}
      <div className="flex gap-3 flex-col sm:flex-row">
        <div className="relative flex-1 max-w-lg">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none" style={{ color:'#6E7A8A' }} />
          <input
            value={search} onChange={e=>setSearch(e.target.value)}
            placeholder="Search services or providers…"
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

      <p className="text-xs font-medium" style={{ color:'#6E7A8A' }}>{filtered.length} providers</p>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map(svc => (
          <div key={svc.id} className="card-premium group cursor-pointer overflow-hidden">
            {/* Photo */}
            <div className="relative aspect-[4/3] overflow-hidden" style={{ backgroundColor:'#F5F2EC' }}>
              <img src={svc.image} alt={svc.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              {/* Availability badge */}
              <div className="absolute top-3 left-3">
                <span
                  className="text-[11px] font-semibold px-2.5 py-1 rounded-full"
                  style={{
                    backgroundColor: svc.available ? '#F0FDF4' : '#F5F2EC',
                    color: svc.available ? '#15803D' : '#6E7A8A',
                    border: `1px solid ${svc.available ? '#BBF7D0' : '#E8E2D8'}`,
                  }}
                >
                  {svc.available ? '● Available' : '○ Busy'}
                </span>
              </div>
              {svc.verified && (
                <div className="absolute bottom-3 left-3 flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold" style={{ backgroundColor:'rgba(255,255,255,0.96)', color:'#1A3353' }}>
                  <CheckCircle2 size={11} style={{ color:'#C9A96E' }} /> Verified Pro
                </div>
              )}
            </div>

            {/* Body */}
            <div className="p-4 space-y-3">
              <div>
                <div className="flex items-center justify-between gap-2 mb-0.5">
                  <h3 className="font-semibold text-sm" style={{ color:'#0F1923' }}>{svc.name}</h3>
                  <div className="flex items-center gap-0.5 shrink-0">
                    <Star size={12} className="fill-amber-400 text-amber-400" />
                    <span className="text-xs font-semibold" style={{ color:'#0F1923' }}>{svc.rating}</span>
                    <span className="text-xs" style={{ color:'#6E7A8A' }}>({svc.reviews})</span>
                  </div>
                </div>
                <p className="text-xs" style={{ color:'#6E7A8A' }}>{svc.title}</p>
              </div>

              <div className="flex flex-wrap gap-1">
                {svc.tags.map(t => (
                  <span key={t} className="text-[10px] font-semibold px-2 py-0.5 rounded-md" style={{ backgroundColor:'#F5F2EC', color:'#1A3353', border:'1px solid #E8E2D8' }}>
                    {t}
                  </span>
                ))}
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs" style={{ color:'#6E7A8A' }}>
                  <MapPin size={11} className="shrink-0" /><span className="truncate">{svc.location}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs" style={{ color:'#6E7A8A' }}>
                  <Clock size={11} className="shrink-0" /><span>{svc.jobs}+ jobs completed</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3" style={{ borderTop:'1px solid #E8E2D8' }}>
                <div>
                  <span className="text-base font-bold" style={{ color:'#0F1923' }}>{svc.rate}</span>
                </div>
                <button
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
                  style={{ backgroundColor:'#C9A96E', color:'#0F1923' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.backgroundColor='#ba965c'; (e.currentTarget as HTMLElement).style.boxShadow='0 4px 12px rgba(201,169,110,0.3)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor='#C9A96E'; (e.currentTarget as HTMLElement).style.boxShadow=''; }}
                >
                  <MessageCircle size={11} /> Book Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <div className="empty-state-icon"><Search size={26} style={{ color:'#6E7A8A' }} /></div>
          <h3 className="font-semibold mb-1" style={{ color:'#0F1923' }}>No providers found</h3>
          <p className="text-sm" style={{ color:'#6E7A8A' }}>Try a different category or search</p>
        </div>
      )}
      <CreateListingModal type="service" open={showModal} onClose={() => setShowModal(false)} onSubmit={handleNewListing} />
    </div>
  );
}
