import React, { useState, useRef, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { useNotifications } from '@/context/NotificationContext';
import {
  Search, Send, Paperclip, Smile, MessageSquare, Phone, Video,
  MoreVertical, ArrowLeft, Check, CheckCheck, MapPin, PlusCircle, Info, Edit2,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';
import { format } from 'date-fns';

interface Message {
  id: string; content: string; sender: 'me' | 'them';
  timestamp: Date; status: 'sent' | 'delivered' | 'read';
  type: 'text' | 'image' | 'location'; media?: string;
}

interface Contact {
  id: string; name: string; lastMessage: string; time: string;
  unread: number; online: boolean; category: string; avatar: string; messages: Message[];
}

const CONTACTS: Contact[] = [
  { id:'1', name:'Alex Johnson', lastMessage:'Is the mountain bike still available?', time:'2m', unread:3, online:true, category:'Marketplace', avatar:'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop', messages:[
    { id:'a1', content:'Hey! I saw your listing for the mountain bike.', sender:'them', timestamp:new Date(Date.now()-1800000), status:'read', type:'text' },
    { id:'a2', content:'Yes it is! Would you like to come see it?', sender:'me', timestamp:new Date(Date.now()-600000), status:'read', type:'text' },
    { id:'a3', content:'Is the mountain bike still available?', sender:'them', timestamp:new Date(Date.now()-120000), status:'delivered', type:'text' },
  ]},
  { id:'2', name:'Tasty Bites', lastMessage:'Your order is being prepared!', time:'15m', unread:1, online:true, category:'Food', avatar:'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=100&auto=format&fit=crop', messages:[
    { id:'b1', content:'Hi, I just placed an order.', sender:'me', timestamp:new Date(Date.now()-1200000), status:'read', type:'text' },
    { id:'b2', content:'Thanks for your order! We received it.', sender:'them', timestamp:new Date(Date.now()-1080000), status:'read', type:'text' },
    { id:'b3', content:'Your order is being prepared!', sender:'them', timestamp:new Date(Date.now()-900000), status:'delivered', type:'text' },
  ]},
  { id:'3', name:'Michael K. (Driver)', lastMessage:"I'm 5 minutes away", time:'32m', unread:0, online:true, category:'Transport', avatar:'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=100&auto=format&fit=crop', messages:[
    { id:'c1', content:'I have accepted your ride request.', sender:'them', timestamp:new Date(Date.now()-2400000), status:'read', type:'text' },
    { id:'c2', content:'Great! How far are you?', sender:'me', timestamp:new Date(Date.now()-2280000), status:'read', type:'text' },
    { id:'c3', content:"I'm 5 minutes away", sender:'them', timestamp:new Date(Date.now()-1920000), status:'read', type:'text' },
  ]},
  { id:'4', name:'Sarah Miller', lastMessage:'The coffee table is already sold, sorry!', time:'2h', unread:0, online:false, category:'Marketplace', avatar:'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop', messages:[
    { id:'d1', content:'Hi Sarah, is the coffee table still available?', sender:'me', timestamp:new Date(Date.now()-7800000), status:'read', type:'text' },
    { id:'d2', content:'The coffee table is already sold, sorry!', sender:'them', timestamp:new Date(Date.now()-7200000), status:'read', type:'text' },
  ]},
  { id:'5', name:'Spice Garden', lastMessage:"We have a lunch special — 20% off!", time:'3h', unread:0, online:true, category:'Food', avatar:'https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=100&auto=format&fit=crop', messages:[
    { id:'e1', content:"We have a lunch special today — 20% off!", sender:'them', timestamp:new Date(Date.now()-10800000), status:'read', type:'text' },
    { id:'e2', content:'What dishes are included?', sender:'me', timestamp:new Date(Date.now()-10500000), status:'read', type:'text' },
    { id:'e3', content:'All curries and biryanis. Would you like to order?', sender:'them', timestamp:new Date(Date.now()-10200000), status:'read', type:'text' },
  ]},
  { id:'6', name:'David Chen', lastMessage:"I can do $800, final offer", time:'1d', unread:0, online:false, category:'Marketplace', avatar:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop', messages:[
    { id:'f1', content:"Would you take $750 for the Trek bike?", sender:'them', timestamp:new Date(Date.now()-86400000), status:'read', type:'text' },
    { id:'f2', content:"The lowest I can go is $820.", sender:'me', timestamp:new Date(Date.now()-82800000), status:'read', type:'text' },
    { id:'f3', content:"I can do $800, final offer", sender:'them', timestamp:new Date(Date.now()-79200000), status:'read', type:'text' },
  ]},
  { id:'7', name:'Support Team', lastMessage:'Is there anything else we can help with?', time:'2d', unread:0, online:true, category:'Support', avatar:'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=100&auto=format&fit=crop', messages:[
    { id:'g1', content:'Hello! How can we help you today?', sender:'them', timestamp:new Date(Date.now()-172800000), status:'read', type:'text' },
    { id:'g2', content:'I have a question about posting a listing.', sender:'me', timestamp:new Date(Date.now()-169200000), status:'read', type:'text' },
    { id:'g3', content:'Go to Marketplace and tap "My Listings" to create one.', sender:'them', timestamp:new Date(Date.now()-165600000), status:'read', type:'text' },
    { id:'g4', content:'Is there anything else we can help with?', sender:'them', timestamp:new Date(Date.now()-162000000), status:'read', type:'text' },
  ]},
];

const CAT_STYLE: Record<string, { bg: string; text: string }> = {
  Marketplace: { bg: '#EEF2FF', text: '#4338CA' },
  Food:        { bg: '#FFF7ED', text: '#C2410C' },
  Transport:   { bg: '#F0FDF4', text: '#15803D' },
  Support:     { bg: '#EFF6FF', text: '#1D4ED8' },
};

const AUTO_REPLIES = [
  "Got it, thanks!", "Sure, let me check on that.", "That works for me!",
  "I'll get back to you shortly.", "Thanks for reaching out!", "Sounds good!",
];

/* ── Empty state ───────────────────────────────────────────────── */
const EmptyState = () => (
  <div className="flex-1 flex flex-col items-center justify-center gap-4 p-10 text-center">
    <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ backgroundColor: '#F0EBE1' }}>
      <MessageSquare size={28} style={{ color: '#C9A96E' }} strokeWidth={1.6} />
    </div>
    <div>
      <h3 className="font-semibold text-lg mb-1.5" style={{ color: '#0F1923', letterSpacing: '-0.02em' }}>Your Messages</h3>
      <p className="text-sm leading-relaxed max-w-xs" style={{ color: '#6E7A8A' }}>
        Select a conversation to start chatting with sellers, restaurants, and service providers.
      </p>
    </div>
  </div>
);

/* ── Main ──────────────────────────────────────────────────────── */
const MessagesSection: React.FC = () => {
  const isMobile = useIsMobile();
  const { addNotification } = useNotifications();
  const [contacts, setContacts] = useState<Contact[]>(CONTACTS);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  const selected = contacts.find(c => c.id === selectedId) ?? null;
  const filtered = search.trim()
    ? contacts.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.lastMessage.toLowerCase().includes(search.toLowerCase()))
    : contacts;

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [selected?.messages.length]);

  const handleSelect = (id: string) => {
    setSelectedId(id);
    setContacts(prev => prev.map(c => c.id === id ? { ...c, unread: 0 } : c));
  };

  const handleSend = () => {
    const text = input.trim();
    if (!text || !selectedId) return;
    const msg: Message = { id: uuidv4(), content: text, sender: 'me', timestamp: new Date(), status: 'sent', type: 'text' };
    setContacts(prev => prev.map(c => c.id === selectedId ? { ...c, messages: [...c.messages, msg], lastMessage: text, time: 'now' } : c));
    setInput('');
    setTimeout(() => {
      const reply: Message = { id: uuidv4(), content: AUTO_REPLIES[Math.floor(Math.random() * AUTO_REPLIES.length)], sender: 'them', timestamp: new Date(), status: 'delivered', type: 'text' };
      setContacts(prev => {
        const updated = prev.map(c => c.id === selectedId ? { ...c, messages: [...c.messages, reply], lastMessage: reply.content, time: 'now' } : c);
        const contact = updated.find(c => c.id === selectedId);
        if (contact) {
          addNotification({ type: 'message', title: contact.name, body: reply.content, avatar: contact.avatar });
        }
        return updated;
      });
    }, 1400);
  };

  const showList = !isMobile || !selectedId;
  const showChat = !isMobile || !!selectedId;

  return (
    <div className="flex h-full overflow-hidden" style={{ backgroundColor: '#FAFAF7' }}>

      {/* ── Contact List ── */}
      {showList && (
        <div
          className={cn('flex flex-col shrink-0 border-r overflow-hidden', isMobile ? 'w-full' : 'w-[300px]')}
          style={{ backgroundColor: '#ffffff', borderColor: '#E8E2D8' }}
        >
          {/* Header */}
          <div className="px-5 pt-6 pb-4 border-b shrink-0" style={{ borderColor: '#E8E2D8' }}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold" style={{ color: '#0F1923', letterSpacing: '-0.03em' }}>Messages</h2>
              <button
                className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
                style={{ color: '#6E7A8A' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.backgroundColor = '#F5F2EC'; (e.currentTarget as HTMLElement).style.color = '#0F1923'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor = ''; (e.currentTarget as HTMLElement).style.color = '#6E7A8A'; }}
              >
                <Edit2 size={15} />
              </button>
            </div>
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none" style={{ color: '#6E7A8A' }} />
              <Input
                placeholder="Search…"
                className="pl-9 h-9 text-sm rounded-lg border focus-visible:ring-1"
                style={{ backgroundColor: '#F5F2EC', borderColor: '#E8E2D8', color: '#0F1923' }}
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
          </div>

          {/* Contacts */}
          <ScrollArea className="flex-1">
            <div className="py-2">
              {filtered.length > 0 ? filtered.map(c => {
                const catStyle = CAT_STYLE[c.category] ?? { bg: '#F5F2EC', text: '#6E7A8A' };
                const isActive = c.id === selectedId;
                return (
                  <button
                    key={c.id}
                    onClick={() => handleSelect(c.id)}
                    className="w-full flex items-center gap-3 px-4 py-3 text-left transition-colors"
                    style={{ backgroundColor: isActive ? '#F0EBE1' : undefined }}
                    onMouseEnter={e => { if (!isActive) (e.currentTarget as HTMLElement).style.backgroundColor = '#F5F2EC'; }}
                    onMouseLeave={e => { if (!isActive) (e.currentTarget as HTMLElement).style.backgroundColor = ''; }}
                  >
                    <div className="relative shrink-0">
                      <Avatar className="h-11 w-11">
                        <AvatarImage src={c.avatar} />
                        <AvatarFallback style={{ backgroundColor: '#E8E2D8', color: '#1A3353', fontSize: '12px', fontWeight: 600 }}>
                          {c.name.split(' ').map(n => n[0]).join('').slice(0,2)}
                        </AvatarFallback>
                      </Avatar>
                      {c.online && (
                        <span className="absolute bottom-0.5 right-0.5 w-2.5 h-2.5 rounded-full border-2" style={{ backgroundColor: '#16A34A', borderColor: '#ffffff' }} />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="font-semibold text-sm truncate" style={{ color: '#0F1923' }}>{c.name}</span>
                        <div className="flex items-center gap-1.5 shrink-0 ml-1">
                          <span className="text-[11px]" style={{ color: '#6E7A8A' }}>{c.time}</span>
                          {c.unread > 0 && (
                            <span className="min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold flex items-center justify-center" style={{ backgroundColor: '#C9A96E', color: '#0F1923' }}>
                              {c.unread}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] px-1.5 py-0.5 rounded font-medium shrink-0 uppercase tracking-wide" style={{ backgroundColor: catStyle.bg, color: catStyle.text }}>
                          {c.category}
                        </span>
                        <p className="text-xs truncate" style={{ color: '#6E7A8A' }}>{c.lastMessage}</p>
                      </div>
                    </div>
                  </button>
                );
              }) : (
                <div className="py-12 text-center text-sm" style={{ color: '#6E7A8A' }}>No conversations found</div>
              )}
            </div>
          </ScrollArea>
        </div>
      )}

      {/* ── Chat Panel ── */}
      {showChat && (
        <div className="flex-1 flex flex-col overflow-hidden min-w-0" style={{ backgroundColor: '#FAFAF7' }}>
          {selected ? (
            <>
              {/* Chat header */}
              <header
                className="h-[68px] shrink-0 flex items-center justify-between px-5 border-b"
                style={{ borderColor: '#E8E2D8', backgroundColor: '#ffffff' }}
              >
                <div className="flex items-center gap-3">
                  {isMobile && (
                    <button
                      className="h-8 w-8 rounded-lg flex items-center justify-center transition-colors"
                      style={{ color: '#6E7A8A' }}
                      onClick={() => setSelectedId(null)}
                      onMouseEnter={e => (e.currentTarget as HTMLElement).style.backgroundColor = '#F5F2EC'}
                      onMouseLeave={e => (e.currentTarget as HTMLElement).style.backgroundColor = ''}
                    >
                      <ArrowLeft size={18} />
                    </button>
                  )}
                  <div className="relative">
                    <Avatar className="h-9 w-9">
                      <AvatarImage src={selected.avatar} />
                      <AvatarFallback style={{ backgroundColor: '#E8E2D8', color: '#1A3353', fontSize: '11px', fontWeight: 600 }}>
                        {selected.name.split(' ').map(n => n[0]).join('').slice(0,2)}
                      </AvatarFallback>
                    </Avatar>
                    {selected.online && (
                      <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2" style={{ backgroundColor: '#16A34A', borderColor: '#ffffff' }} />
                    )}
                  </div>
                  <div>
                    <p className="font-semibold text-sm" style={{ color: '#0F1923', letterSpacing: '-0.01em' }}>{selected.name}</p>
                    <span className="text-xs" style={{ color: selected.online ? '#16A34A' : '#6E7A8A' }}>
                      {selected.online ? 'Active now' : 'Offline'}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  {[Phone, Video, Info, MoreVertical].map((Icon, i) => (
                    <button
                      key={i}
                      className="h-9 w-9 rounded-lg flex items-center justify-center transition-colors"
                      style={{ color: '#6E7A8A' }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.backgroundColor = '#F5F2EC'; (e.currentTarget as HTMLElement).style.color = '#0F1923'; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor = ''; (e.currentTarget as HTMLElement).style.color = '#6E7A8A'; }}
                    >
                      <Icon size={16} />
                    </button>
                  ))}
                </div>
              </header>

              {/* Messages */}
              <ScrollArea className="flex-1">
                <div className="px-6 py-6 flex flex-col gap-1 max-w-4xl mx-auto">
                  {/* Contact intro */}
                  <div className="flex flex-col items-center py-8 mb-4">
                    <Avatar className="h-18 w-18 mb-4" style={{ width: 72, height: 72, border: '3px solid #E8E2D8' }}>
                      <AvatarImage src={selected.avatar} />
                      <AvatarFallback className="text-2xl" style={{ backgroundColor: '#E8E2D8', color: '#1A3353', fontWeight: 700 }}>
                        {selected.name.split(' ').map(n => n[0]).join('').slice(0,2)}
                      </AvatarFallback>
                    </Avatar>
                    <h3 className="text-xl font-bold mb-1" style={{ color: '#0F1923', letterSpacing: '-0.03em' }}>{selected.name}</h3>
                    <p className="text-xs mb-3" style={{ color: '#6E7A8A' }}>Start of conversation with {selected.name}</p>
                    <span
                      className="text-[10px] font-semibold px-2.5 py-1 rounded-full uppercase tracking-widest"
                      style={{ backgroundColor: CAT_STYLE[selected.category]?.bg ?? '#F5F2EC', color: CAT_STYLE[selected.category]?.text ?? '#6E7A8A' }}
                    >
                      {selected.category}
                    </span>
                  </div>

                  {selected.messages.map(msg => {
                    const isMe = msg.sender === 'me';
                    return (
                      <div key={msg.id} className={cn('flex mb-1.5', isMe ? 'justify-end' : 'justify-start')}>
                        {!isMe && (
                          <Avatar className="h-7 w-7 mr-2 mt-auto shrink-0">
                            <AvatarImage src={selected.avatar} />
                            <AvatarFallback style={{ backgroundColor: '#E8E2D8', color: '#1A3353', fontSize: '10px', fontWeight: 600 }}>
                              {selected.name[0]}
                            </AvatarFallback>
                          </Avatar>
                        )}
                        <div
                          className={cn('max-w-[68%] px-4 py-2.5 rounded-2xl', isMe ? 'rounded-tr-sm' : 'rounded-tl-sm')}
                          style={{
                            backgroundColor: isMe ? '#1A3353' : '#ffffff',
                            color: isMe ? '#ffffff' : '#0F1923',
                            border: isMe ? 'none' : '1px solid #E8E2D8',
                            boxShadow: isMe ? 'none' : '0 1px 3px rgba(15,25,35,0.04)',
                          }}
                        >
                          {msg.type === 'text' && <p className="text-sm leading-relaxed break-words">{msg.content}</p>}
                          {msg.type === 'image' && msg.media && (
                            <img src={msg.media} alt="" className="rounded-xl max-w-full max-h-48 object-cover mb-1" />
                          )}
                          {msg.type === 'location' && (
                            <div className="flex items-center gap-2 py-0.5">
                              <MapPin size={14} style={{ color: '#C9A96E' }} />
                              <span className="text-sm">Shared a location</span>
                            </div>
                          )}
                          <div className={cn('flex items-center gap-1 mt-1', isMe ? 'justify-end' : 'justify-start')}>
                            <span className="text-[10px]" style={{ color: isMe ? 'rgba(255,255,255,0.5)' : '#6E7A8A' }}>
                              {format(msg.timestamp, 'HH:mm')}
                            </span>
                            {isMe && (
                              msg.status === 'read'
                                ? <CheckCheck size={12} style={{ color: '#C9A96E' }} />
                                : <Check size={12} style={{ color: 'rgba(255,255,255,0.5)' }} />
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                  <div ref={bottomRef} />
                </div>
              </ScrollArea>

              {/* Input bar */}
              <div className="shrink-0 p-4 px-5 border-t" style={{ backgroundColor: '#ffffff', borderColor: '#E8E2D8' }}>
                <div
                  className="flex items-center gap-2 px-4 py-2 rounded-xl border transition-shadow focus-within:border-[#C9A96E]"
                  style={{ backgroundColor: '#FAFAF7', borderColor: '#E8E2D8' }}
                >
                  <button className="h-8 w-8 shrink-0 rounded-lg flex items-center justify-center transition-colors" style={{ color: '#6E7A8A' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#0F1923'; (e.currentTarget as HTMLElement).style.backgroundColor = '#F0EBE1'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#6E7A8A'; (e.currentTarget as HTMLElement).style.backgroundColor = ''; }}
                  >
                    <PlusCircle size={17} />
                  </button>
                  <button className="h-8 w-8 shrink-0 rounded-lg hidden sm:flex items-center justify-center transition-colors" style={{ color: '#6E7A8A' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#0F1923'; (e.currentTarget as HTMLElement).style.backgroundColor = '#F0EBE1'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#6E7A8A'; (e.currentTarget as HTMLElement).style.backgroundColor = ''; }}
                  >
                    <Paperclip size={15} />
                  </button>
                  <Input
                    placeholder={`Message ${selected.name}…`}
                    className="flex-1 h-9 border-none bg-transparent px-0 focus-visible:ring-0 text-sm"
                    style={{ color: '#0F1923' }}
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleSend()}
                  />
                  <button className="h-8 w-8 shrink-0 rounded-lg hidden sm:flex items-center justify-center transition-colors" style={{ color: '#6E7A8A' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#0F1923'; (e.currentTarget as HTMLElement).style.backgroundColor = '#F0EBE1'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#6E7A8A'; (e.currentTarget as HTMLElement).style.backgroundColor = ''; }}
                  >
                    <Smile size={15} />
                  </button>
                  <button
                    className="h-8 w-8 shrink-0 rounded-lg flex items-center justify-center transition-all"
                    style={{
                      backgroundColor: input.trim() ? '#1A3353' : 'transparent',
                      color: input.trim() ? '#ffffff' : '#6E7A8A',
                    }}
                    onClick={handleSend}
                    disabled={!input.trim()}
                    onMouseEnter={e => { if (input.trim()) (e.currentTarget as HTMLElement).style.backgroundColor = '#142842'; }}
                    onMouseLeave={e => { if (input.trim()) (e.currentTarget as HTMLElement).style.backgroundColor = '#1A3353'; }}
                  >
                    <Send size={14} />
                  </button>
                </div>
                <p className="text-center text-[10px] mt-2" style={{ color: '#6E7A8A' }}>
                  End-to-end encrypted · Your privacy is protected
                </p>
              </div>
            </>
          ) : (
            <EmptyState />
          )}
        </div>
      )}
    </div>
  );
};

export default MessagesSection;
