import React, { useState } from 'react';
import { Search, Plus, Calendar, MapPin, Clock, Users, Ticket, Heart, ArrowUpRight, SlidersHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';
import CreateListingModal from '@/components/shared/CreateListingModal';
import { useUserListings } from '@/context/UserListingsContext';

const CATEGORIES = ['All', 'Music', 'Sports', 'Arts & Culture', 'Business', 'Food & Drink', 'Tech'];

const EVENTS = [
  { id:'1', title:'Coachella Valley Music & Arts', category:'Music', date:'Apr 12–14, 2025', time:'2:00 PM', location:'Indio, CA', price:449, priceDisplay:'$449', attendees:125000, attending:true, featured:true, image:'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80', host:'Goldenvoice', tag:'Trending' },
  { id:'2', title:'TechCrunch Disrupt 2025', category:'Tech', date:'Oct 27–29, 2025', time:'9:00 AM', location:'San Francisco, CA', price:1299, priceDisplay:'$1,299', attendees:8500, attending:false, featured:true, image:'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=800&q=80', host:'TechCrunch', tag:'Must Attend' },
  { id:'3', title:'World Street Food Congress', category:'Food & Drink', date:'Mar 22, 2025', time:'11:00 AM', location:'New York, NY', price:85, priceDisplay:'$85', attendees:4200, attending:false, featured:false, image:'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=800&q=80', host:'WSFC', tag:'Limited Seats' },
  { id:'4', title:'NBA All-Star Weekend', category:'Sports', date:'Feb 14–16, 2025', time:'7:00 PM', location:'Indianapolis, IN', price:320, priceDisplay:'$320', attendees:65000, attending:true, featured:false, image:'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80', host:'NBA', tag:'Hot' },
  { id:'5', title:'Art Basel Miami Beach', category:'Arts & Culture', date:'Dec 4–8, 2025', time:'Varies', location:'Miami Beach, FL', price:72, priceDisplay:'$72', attendees:93000, attending:false, featured:false, image:'https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=800&q=80', host:'Art Basel', tag:'Premium' },
  { id:'6', title:'SaaStr Annual Summit', category:'Business', date:'Sep 10–12, 2025', time:'8:30 AM', location:'San Mateo, CA', price:1499, priceDisplay:'$1,499', attendees:12000, attending:false, featured:false, image:'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80', host:'SaaStr', tag:'Sold Out Soon' },
  { id:'7', title:'Electric Daisy Carnival Las Vegas', category:'Music', date:'May 17–19, 2025', time:'5:00 PM', location:'Las Vegas, NV', price:379, priceDisplay:'$379', attendees:155000, attending:false, featured:false, image:'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=800&q=80', host:'Insomniac Events', tag:'Epic' },
  { id:'8', title:'Local Farmers & Artisan Market', category:'Food & Drink', date:'Every Sunday', time:'8:00 AM', location:'Brooklyn, NY', price:0, priceDisplay:'Free', attendees:2200, attending:false, featured:false, image:'https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=800&q=80', host:'BK Farmers Co.', tag:'Weekly' },
];

const TAG_STYLE: Record<string,{ bg:string; text:string }> = {
  'Trending':      { bg:'#FEF2F2', text:'#B91C1C' },
  'Must Attend':   { bg:'#F5F3FF', text:'#6D28D9' },
  'Limited Seats': { bg:'#FFFBEB', text:'#B45309' },
  'Hot':           { bg:'#FFF7ED', text:'#C2410C' },
  'Premium':       { bg:'#EFF6FF', text:'#1D4ED8' },
  'Sold Out Soon': { bg:'#FEF2F2', text:'#991B1B' },
  'Epic':          { bg:'#FDF4FF', text:'#86198F' },
  'Weekly':        { bg:'#F0FDF4', text:'#15803D' },
};

const CAT_STYLE: Record<string,{ bg:string; text:string }> = {
  'Music':       { bg:'#F5F3FF', text:'#6D28D9' },
  'Tech':        { bg:'#EFF6FF', text:'#1D4ED8' },
  'Food & Drink':{ bg:'#FFF7ED', text:'#C2410C' },
  'Sports':      { bg:'#F0FDF4', text:'#15803D' },
  'Arts & Culture':{ bg:'#FDF4FF', text:'#86198F' },
  'Business':    { bg:'#F8FAFC', text:'#475569' },
};

const EVT_PLACEHOLDER = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80';

export default function EventsSection() {
  const [activeCat, setActiveCat] = useState('All');
  const [search, setSearch] = useState('');
  const [saved, setSaved] = useState<Set<string>>(new Set());
  const [showModal, setShowModal] = useState(false);
  const { getListingsForSection, addListing } = useUserListings();
  const userListings = getListingsForSection('event');

  const allEvents = [...userListings, ...EVENTS];
  const filtered = allEvents.filter(e =>
    (activeCat === 'All' || e.category === activeCat) &&
    e.title.toLowerCase().includes(search.toLowerCase())
  );

  const featuredEvent = activeCat === 'All' && !search ? filtered.find(e => e.featured) : null;
  const gridEvents = featuredEvent ? filtered.filter(e => e.id !== featuredEvent.id) : filtered;

  const handleNewListing = (data: any) => {
    const price = Number(data.price) || 0;
    const event = {
      id: `u_${Date.now()}`,
      title: data.title || 'Untitled Event',
      category: data.category || 'Community',
      date: data.date || 'TBD',
      time: data.time || 'TBD',
      location: data.location || 'TBD',
      price,
      priceDisplay: price === 0 ? 'Free' : `$${price}`,
      attendees: 0,
      attending: false,
      featured: false,
      image: EVT_PLACEHOLDER,
      host: data.host || 'You',
      tag: 'New',
    };
    addListing('event', event);
  };

  return (
    <div className="section-padding space-y-6">
      {/* Header */}
      <div className="section-header">
        <div>
          <div className="gold-accent mb-3" />
          <h1 className="text-2xl font-bold" style={{ color:'#0F1923', letterSpacing:'-0.03em' }}>Events</h1>
          <p className="text-sm mt-1" style={{ color:'#6E7A8A' }}>Curated cultural, professional, and community events</p>
        </div>
        <button
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all"
          style={{ backgroundColor:'#1A3353', color:'#ffffff' }}
          onClick={() => setShowModal(true)}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.backgroundColor='#142842'; (e.currentTarget as HTMLElement).style.boxShadow='0 4px 14px rgba(26,51,83,0.25)'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor='#1A3353'; (e.currentTarget as HTMLElement).style.boxShadow=''; }}
        >
          <Plus size={15} strokeWidth={2.5} /> Create Event
        </button>
      </div>

      {/* Search */}
      <div className="flex gap-3 flex-col sm:flex-row">
        <div className="relative flex-1 max-w-lg">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none" style={{ color:'#6E7A8A' }} />
          <input
            value={search} onChange={e=>setSearch(e.target.value)}
            placeholder="Search events, artists, venues…"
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

      <p className="text-xs font-medium" style={{ color:'#6E7A8A' }}>{filtered.length} events</p>

      {/* Featured Hero */}
      {featuredEvent && (() => {
        const tagStyle = TAG_STYLE[featuredEvent.tag] ?? { bg:'#F5F2EC', text:'#6E7A8A' };
        return (
          <div className="relative rounded-2xl overflow-hidden cursor-pointer group" style={{ height:'240px', border:'1px solid #E8E2D8' }}>
            <img src={featuredEvent.image} alt={featuredEvent.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0" style={{ background:'linear-gradient(to right, rgba(15,25,35,0.82) 0%, rgba(15,25,35,0.55) 50%, rgba(15,25,35,0.15) 100%)' }} />
            <div className="absolute inset-0 p-7 flex flex-col justify-end">
              <span className="self-start text-[11px] font-semibold px-2.5 py-1 rounded-lg mb-3" style={{ backgroundColor:tagStyle.bg, color:tagStyle.text }}>
                {featuredEvent.tag}
              </span>
              <h2 className="text-2xl font-bold mb-2" style={{ color:'#ffffff', letterSpacing:'-0.03em' }}>{featuredEvent.title}</h2>
              <div className="flex items-center gap-4 text-sm" style={{ color:'rgba(255,255,255,0.75)' }}>
                <span className="flex items-center gap-1.5"><Calendar size={13} />{featuredEvent.date}</span>
                <span className="flex items-center gap-1.5"><MapPin size={13} />{featuredEvent.location}</span>
                <span className="font-semibold ml-auto" style={{ color:'#C9A96E' }}>{featuredEvent.priceDisplay}</span>
              </div>
            </div>
            <button
              className="absolute top-5 right-5 flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all"
              style={{ backgroundColor:'#C9A96E', color:'#0F1923' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.backgroundColor='#ba965c'; (e.currentTarget as HTMLElement).style.transform='translateY(-1px)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor='#C9A96E'; (e.currentTarget as HTMLElement).style.transform=''; }}
            >
              Get Tickets <ArrowUpRight size={14} />
            </button>
          </div>
        );
      })()}

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {gridEvents.map(e => {
          const tagStyle = TAG_STYLE[e.tag] ?? { bg:'#F5F2EC', text:'#6E7A8A' };
          const catStyle = CAT_STYLE[e.category] ?? { bg:'#F5F2EC', text:'#6E7A8A' };
          return (
            <div key={e.id} className="card-premium group cursor-pointer overflow-hidden">
              {/* Image */}
              <div className="relative aspect-video overflow-hidden" style={{ backgroundColor:'#F5F2EC' }}>
                <img src={e.image} alt={e.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 left-3">
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md" style={{ backgroundColor:tagStyle.bg, color:tagStyle.text }}>
                    {e.tag}
                  </span>
                </div>
                <button
                  onClick={ev=>{ev.stopPropagation(); setSaved(s=>{const n=new Set(s); n.has(e.id)?n.delete(e.id):n.add(e.id); return n;});}}
                  className="absolute top-3 right-3 w-7 h-7 rounded-full flex items-center justify-center"
                  style={{ backgroundColor:'rgba(255,255,255,0.96)', boxShadow:'0 1px 4px rgba(15,25,35,0.12)' }}
                >
                  <Heart size={13} style={{ color: saved.has(e.id) ? undefined : '#6E7A8A' }} className={saved.has(e.id) ? 'fill-red-500 text-red-500' : ''} />
                </button>
                {e.attending && (
                  <div className="absolute bottom-3 left-3">
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md" style={{ backgroundColor:'#C9A96E', color:'#0F1923' }}>
                      ✓ Attending
                    </span>
                  </div>
                )}
              </div>

              {/* Body */}
              <div className="p-4 space-y-3">
                <div>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md" style={{ backgroundColor:catStyle.bg, color:catStyle.text }}>
                    {e.category}
                  </span>
                  <h3 className="font-semibold text-sm leading-tight mt-2 line-clamp-2" style={{ color:'#0F1923' }}>{e.title}</h3>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-xs" style={{ color:'#6E7A8A' }}>
                    <Calendar size={11} className="shrink-0" />{e.date}
                    <span style={{ color:'#E8E2D8' }}>·</span>
                    <Clock size={11} className="shrink-0" />{e.time}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs" style={{ color:'#6E7A8A' }}>
                    <MapPin size={11} className="shrink-0" />{e.location}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs" style={{ color:'#6E7A8A' }}>
                    <Users size={11} className="shrink-0" />{e.attendees.toLocaleString()} attending
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3" style={{ borderTop:'1px solid #E8E2D8' }}>
                  <div>
                    <span className="font-bold" style={{ color:'#0F1923', fontSize:'13px' }}>{e.priceDisplay}</span>
                    {e.price === 0 && <span className="text-[10px] font-semibold ml-1.5" style={{ color:'#15803D' }}>FREE</span>}
                  </div>
                  <button
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
                    style={{ backgroundColor:'#1A3353', color:'#ffffff' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.backgroundColor='#142842'; (e.currentTarget as HTMLElement).style.boxShadow='0 4px 10px rgba(26,51,83,0.25)'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor='#1A3353'; (e.currentTarget as HTMLElement).style.boxShadow=''; }}
                  >
                    <Ticket size={11} /> Tickets
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <div className="empty-state-icon"><Calendar size={26} style={{ color:'#6E7A8A' }} /></div>
          <h3 className="font-semibold mb-1" style={{ color:'#0F1923' }}>No events found</h3>
          <p className="text-sm" style={{ color:'#6E7A8A' }}>Try a different category or search term</p>
        </div>
      )}
      <CreateListingModal type="event" open={showModal} onClose={() => setShowModal(false)} onSubmit={handleNewListing} />
    </div>
  );
}
