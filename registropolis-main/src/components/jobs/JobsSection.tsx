import React, { useState } from 'react';
import { Search, Plus, MapPin, Clock, DollarSign, Building, Bookmark, ArrowUpRight, SlidersHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';
import CreateListingModal from '@/components/shared/CreateListingModal';
import { useUserListings } from '@/context/UserListingsContext';

const FILTERS = ['All', 'Remote', 'Full-time', 'Part-time', 'Contract', 'Internship'];

const JOBS = [
  { id:'1', title:'Senior Frontend Engineer', company:'Vercel', location:'Remote', salary:'$140k – $180k', type:'Full-time', remote:true, posted:'2d ago', category:'Engineering', logo:'V', color:'#0F1923', desc:'Build the future of web deployment tools with React, TypeScript, and Next.js. Own core parts of our dashboard product.', tags:['React','TypeScript','Next.js'] },
  { id:'2', title:'Product Designer', company:'Figma', location:'San Francisco, CA', salary:'$130k – $160k', type:'Full-time', remote:false, posted:'3d ago', category:'Design', logo:'F', color:'#7C3AED', desc:'Shape the design system and user experience for millions of designers worldwide. Deep knowledge of design systems required.', tags:['Figma','Design Systems','Prototyping'] },
  { id:'3', title:'Data Scientist', company:'Stripe', location:'Remote', salary:'$150k – $200k', type:'Full-time', remote:true, posted:'1d ago', category:'Data', logo:'S', color:'#1A3353', desc:"Drive data-driven decisions across Stripe's payments infrastructure. Experience with ML and large datasets required.", tags:['Python','ML','SQL'] },
  { id:'4', title:'iOS Engineer', company:'Linear', location:'Remote', salary:'$160k – $210k', type:'Full-time', remote:true, posted:'5d ago', category:'Engineering', logo:'L', color:'#1E293B', desc:'Build blazing fast native iOS experiences for our project management tool. Swift and SwiftUI experience required.', tags:['Swift','SwiftUI','iOS'] },
  { id:'5', title:'Marketing Manager', company:'Notion', location:'New York, NY', salary:'$110k – $140k', type:'Full-time', remote:false, posted:'1w ago', category:'Marketing', logo:'N', color:'#171717', desc:'Lead growth marketing strategies for one of the fastest-growing productivity tools. Experience with B2B SaaS required.', tags:['Growth','SEO','B2B SaaS'] },
  { id:'6', title:'Backend Engineer', company:'PlanetScale', location:'Remote', salary:'$160k – $200k', type:'Contract', remote:true, posted:'4d ago', category:'Engineering', logo:'P', color:'#7E22CE', desc:'Scale distributed database infrastructure serving billions of queries. Go and MySQL expertise required.', tags:['Go','MySQL','Distributed Systems'] },
  { id:'7', title:'UX Researcher', company:'Airbnb', location:'San Francisco, CA', salary:'$120k – $150k', type:'Full-time', remote:false, posted:'6d ago', category:'Design', logo:'A', color:'#E11D48', desc:'Conduct user research to inform product decisions for our host and guest experience teams.', tags:['User Research','Usability','Figma'] },
  { id:'8', title:'DevOps Engineer', company:'GitHub', location:'Remote', salary:'$145k – $190k', type:'Full-time', remote:true, posted:'2d ago', category:'Engineering', logo:'G', color:'#1C1C1E', desc:'Own deployment pipelines and infrastructure reliability for GitHub Actions and CI/CD systems.', tags:['Kubernetes','Terraform','AWS'] },
];

const TYPE_STYLE: Record<string,{ bg:string; text:string; border:string }> = {
  'Full-time': { bg:'#F0FDF4', text:'#15803D', border:'#BBF7D0' },
  'Contract':  { bg:'#F5F3FF', text:'#6D28D9', border:'#DDD6FE' },
  'Part-time': { bg:'#EFF6FF', text:'#1D4ED8', border:'#BFDBFE' },
  'Internship':{ bg:'#FFFBEB', text:'#B45309', border:'#FDE68A' },
};

export default function JobsSection() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [saved, setSaved] = useState<Set<string>>(new Set());
  const [showModal, setShowModal] = useState(false);
  const { getListingsForSection, addListing } = useUserListings();
  const userListings = getListingsForSection('job');

  const allJobs = [...userListings, ...JOBS];
  const filtered = allJobs.filter(j => {
    const match = activeFilter === 'All' || (activeFilter === 'Remote' && j.remote) || j.type === activeFilter;
    return match && (j.title.toLowerCase().includes(search.toLowerCase()) || j.company.toLowerCase().includes(search.toLowerCase()));
  });

  const handleNewListing = (data: any) => {
    const job = {
      id: `u_${Date.now()}`,
      title: data.title || 'Untitled Role',
      company: data.company || 'Your Company',
      location: data.remote ? 'Remote' : (data.location || 'TBD'),
      salary: data.salary || 'Competitive',
      type: data.type || 'Full-time',
      remote: data.remote || false,
      posted: 'just now',
      category: 'Other',
      logo: (data.company?.[0] || 'Y').toUpperCase(),
      color: '#C9A96E',
      desc: data.description || '',
      tags: data.tags ? data.tags.split(',').map((t: string) => t.trim()).filter(Boolean) : [],
    };
    addListing('job', job);
  };

  return (
    <div className="section-padding space-y-6">
      {/* Header */}
      <div className="section-header">
        <div>
          <div className="gold-accent mb-3" />
          <h1 className="text-2xl font-bold" style={{ color:'#0F1923', letterSpacing:'-0.03em' }}>Careers</h1>
          <p className="text-sm mt-1" style={{ color:'#6E7A8A' }}>Curated opportunities from top companies and local leaders</p>
        </div>
        <button
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all"
          style={{ backgroundColor:'#1A3353', color:'#ffffff' }}
          onClick={() => setShowModal(true)}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.backgroundColor='#142842'; (e.currentTarget as HTMLElement).style.boxShadow='0 4px 14px rgba(26,51,83,0.25)'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor='#1A3353'; (e.currentTarget as HTMLElement).style.boxShadow=''; }}
        >
          <Plus size={15} strokeWidth={2.5} /> Post a Role
        </button>
      </div>

      {/* Search */}
      <div className="flex gap-3 flex-col sm:flex-row">
        <div className="relative flex-1 max-w-lg">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none" style={{ color:'#6E7A8A' }} />
          <input
            value={search} onChange={e=>setSearch(e.target.value)}
            placeholder="Search roles, companies…"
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

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        {FILTERS.map(f => (
          <button key={f} onClick={()=>setActiveFilter(f)} className={cn('chip', activeFilter===f ? 'chip-active' : 'chip-default')}>
            {f}
          </button>
        ))}
      </div>

      <p className="text-xs font-medium" style={{ color:'#6E7A8A' }}>{filtered.length} positions available</p>

      {/* Job list */}
      <div className="space-y-3">
        {filtered.map(job => {
          const typeStyle = TYPE_STYLE[job.type] ?? { bg:'#F5F2EC', text:'#6E7A8A', border:'#E8E2D8' };
          return (
            <div
              key={job.id}
              className="card-premium p-5 cursor-pointer group"
              style={{ transition:'all 0.2s' }}
            >
              <div className="flex items-start gap-4">
                {/* Logo */}
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center text-white font-bold text-base shrink-0"
                  style={{ backgroundColor: job.color }}
                >
                  {job.logo}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-semibold text-sm leading-tight mb-1" style={{ color:'#0F1923' }}>{job.title}</h3>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="flex items-center gap-1 text-sm font-medium" style={{ color:'#1A3353' }}>
                          <Building size={13} style={{ color:'#6E7A8A' }} />{job.company}
                        </span>
                        <span style={{ color:'#E8E2D8' }}>·</span>
                        <span className="flex items-center gap-1 text-xs" style={{ color:'#6E7A8A' }}>
                          <MapPin size={12} />{job.location}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={e=>{e.stopPropagation(); setSaved(s=>{const n=new Set(s); n.has(job.id)?n.delete(job.id):n.add(job.id); return n;});}}
                      className="shrink-0 p-1 rounded-lg transition-colors"
                      onMouseEnter={e => (e.currentTarget as HTMLElement).style.backgroundColor='#F5F2EC'}
                      onMouseLeave={e => (e.currentTarget as HTMLElement).style.backgroundColor=''}
                    >
                      <Bookmark
                        size={16}
                        style={{ color: saved.has(job.id) ? '#C9A96E' : '#6E7A8A' }}
                        className={saved.has(job.id) ? 'fill-[#C9A96E]' : ''}
                      />
                    </button>
                  </div>

                  <p className="text-xs leading-relaxed mt-2 line-clamp-2" style={{ color:'#6E7A8A' }}>{job.desc}</p>

                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {job.tags.map(tag => (
                      <span key={tag} className="text-[10px] font-semibold px-2 py-0.5 rounded-md" style={{ backgroundColor:'#F5F2EC', color:'#1A3353', border:'1px solid #E8E2D8' }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between mt-4 pt-3.5" style={{ borderTop:'1px solid #E8E2D8' }}>
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-lg border" style={{ backgroundColor:typeStyle.bg, color:typeStyle.text, borderColor:typeStyle.border }}>
                    {job.type}
                  </span>
                  <span className="flex items-center gap-1 text-sm font-semibold" style={{ color:'#0F1923' }}>
                    <DollarSign size={13} style={{ color:'#C9A96E' }} />{job.salary}
                  </span>
                  <span className="flex items-center gap-1 text-xs" style={{ color:'#6E7A8A' }}>
                    <Clock size={11} />{job.posted}
                  </span>
                </div>
                <button
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all"
                  style={{ backgroundColor:'#1A3353', color:'#ffffff' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.backgroundColor='#142842'; (e.currentTarget as HTMLElement).style.boxShadow='0 4px 12px rgba(26,51,83,0.25)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor='#1A3353'; (e.currentTarget as HTMLElement).style.boxShadow=''; }}
                >
                  Apply <ArrowUpRight size={13} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <div className="empty-state-icon"><Search size={26} style={{ color:'#6E7A8A' }} /></div>
          <h3 className="font-semibold mb-1" style={{ color:'#0F1923' }}>No roles found</h3>
          <p className="text-sm" style={{ color:'#6E7A8A' }}>Try a different filter or search term</p>
        </div>
      )}
      <CreateListingModal type="job" open={showModal} onClose={() => setShowModal(false)} onSubmit={handleNewListing} />
    </div>
  );
}
