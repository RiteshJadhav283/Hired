import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Target, CalendarDays, Users, ChevronRight, Sparkles, Code2, MapPin, DollarSign, Activity } from 'lucide-react';
import GlassPanel from '../components/ui/GlassPanel';
import GlowingButton from '../components/ui/GlowingButton';
import { useNavigate } from 'react-router-dom';

export default function HomeHubPage() {
  const [activeTab, setActiveTab] = useState('Jobs');
  const navigate = useNavigate();

  const tabs = ['Jobs', 'Internships', 'Events'];

  const MatchCard = ({ role, company, matchPct, isUrgent, salary, location, techStack }) => (
    <motion.div 
      whileHover={{ scale: 1.01, boxShadow: '0 8px 32px rgba(74, 59, 50, 0.08)' }}
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--outline-variant)',
        borderRadius: '12px',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        cursor: 'pointer',
        marginBottom: '16px',
        position: 'relative',
        overflow: 'hidden'
      }}
      onClick={() => navigate('/swipe')}
    >
      {isUrgent && <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: 'var(--tertiary)' }} />}
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <h4 style={{ fontSize: '18px', color: 'var(--primary)', letterSpacing: '-0.01em' }}>{role}</h4>
            {isUrgent && <span style={{ background: 'var(--surface-container)', color: 'var(--tertiary)', padding: '2px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 700, border: '1px solid rgba(217, 119, 54, 0.2)' }}>FAST TRACK</span>}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', color: 'var(--on-surface-variant)', fontSize: '13px' }}>
            <span style={{ fontWeight: 600 }}>{company}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={12}/> {location}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><DollarSign size={12}/> {salary}</span>
          </div>
        </div>
        
        <div style={{ textAlign: 'right', background: 'var(--surface-container-high)', padding: '8px 12px', borderRadius: '8px' }}>
          <div style={{ color: 'var(--primary)', fontWeight: 800, fontSize: '18px' }}>{matchPct}%</div>
          <div style={{ color: 'var(--on-surface-variant)', fontSize: '10px', display: 'flex', alignItems: 'center', gap: '4px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            <Sparkles size={10}/> Match
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {techStack.map(tech => (
           <span key={tech} style={{ background: 'var(--surface-container)', color: 'var(--on-surface-variant)', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>
             <Code2 size={12} /> {tech}
           </span>
        ))}
      </div>
    </motion.div>
  );

  const ActivityFeedItem = ({ title, desc, time, isPending }) => (
    <div style={{ paddingLeft: '24px', position: 'relative', marginBottom: '24px' }}>
      <div style={{ position: 'absolute', left: '-5px', top: '2px', width: '10px', height: '10px', borderRadius: '5px', background: isPending ? 'var(--surface-container-high)' : 'var(--secondary)', border: '2px solid var(--surface)' }} />
      <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--primary)', marginBottom: '4px' }}>{title}</div>
      <div style={{ fontSize: '12px', color: 'var(--on-surface-variant)', marginBottom: '8px', lineHeight: 1.5 }}>{desc}</div>
      <div style={{ fontSize: '11px', color: 'var(--on-surface-variant)', fontFamily: 'JetBrains Mono' }}>{time}</div>
    </div>
  );

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(250px, 1fr) 2.5fr 1.2fr', gap: '32px' }}>
      
      {/* Column 1: Stats & Navigation */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <h2 style={{ fontSize: '28px' }}>Opportunity Hub</h2>
        
        <GlassPanel intensity="low" style={{ padding: '20px' }}>
          <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--on-surface-variant)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '16px' }}>Profile Strength Vectors</div>
          
          <div style={{ marginBottom: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '6px' }}><span>Backend Architecture</span> <span>94%</span></div>
            <div style={{ height: '4px', background: 'var(--surface-container-high)', borderRadius: '2px' }}><div style={{ width: '94%', height: '100%', background: 'var(--secondary)' }}/></div>
          </div>
          <div style={{ marginBottom: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '6px' }}><span>React / FE Setup</span> <span>88%</span></div>
            <div style={{ height: '4px', background: 'var(--surface-container-high)', borderRadius: '2px' }}><div style={{ width: '88%', height: '100%', background: 'var(--secondary)' }}/></div>
          </div>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '6px' }}><span>System Design</span> <span>72%</span></div>
            <div style={{ height: '4px', background: 'var(--surface-container-high)', borderRadius: '2px' }}><div style={{ width: '72%', height: '100%', background: 'var(--tertiary)' }}/></div>
          </div>
        </GlassPanel>

        <div style={{ background: 'var(--surface)', border: '1px solid var(--outline-variant)', borderRadius: '12px', overflow: 'hidden' }}>
           {['Active Job Search', 'Passive Discovery', 'Interview Prep'].map((mode, i) => (
             <div key={mode} style={{ padding: '16px 20px', borderBottom: i !== 2 ? '1px solid var(--outline-variant)' : 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', background: i === 0 ? 'var(--surface-container)' : 'transparent' }}>
               <span style={{ fontSize: '13px', fontWeight: i === 0 ? 600 : 500, color: i === 0 ? 'var(--primary)' : 'var(--on-surface-variant)' }}>{mode}</span>
               {i === 0 && <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--tertiary)', boxShadow: '0 0 8px rgba(217, 119, 54, 0.4)' }} />}
             </div>
           ))}
        </div>
      </div>

      {/* Column 2: Main Feed */}
      <div>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', background: 'var(--surface-container-low)', padding: '6px', borderRadius: '12px', display: 'inline-flex', border: '1px solid var(--outline-variant)' }}>
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                background: activeTab === tab ? 'var(--surface)' : 'transparent',
                color: activeTab === tab ? 'var(--primary)' : 'var(--on-surface-variant)',
                boxShadow: activeTab === tab ? '0 2px 8px rgba(0,0,0,0.05)' : 'none',
                border: 'none', padding: '8px 24px', borderRadius: '8px', fontWeight: 600, fontSize: '13px', cursor: 'pointer', transition: 'all 0.2s ease'
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h3 style={{ fontSize: '16px', color: 'var(--on-surface-variant)' }}>Algorithmically Curated Roles</h3>
          <span style={{ color: 'var(--tertiary)', fontSize: '12px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
             <Activity size={14}/> Enter Swiper Mode
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <MatchCard role="Senior Frontend Engineer" company="Vercel" matchPct="98" isUrgent salary="$180k - $210k" location="Remote (US)" techStack={["React", "Next.js", "TypeScript"]} />
          <MatchCard role="AI Platform Developer" company="OpenAI" matchPct="94" salary="$200k - $250k" location="San Francisco / Hybrid" techStack={["Python", "React", "WebSocket"]} />
          <MatchCard role="Staff Software Engineer" company="Stripe" matchPct="89" salary="$220k - $300k" location="Remote (Global)" techStack={["Node.js", "React", "System Design"]} />
          <MatchCard role="Lead Architect" company="Airbnb" matchPct="82" salary="$190k - $240k" location="New York" techStack={["GraphQL", "React", "Java"]} />
        </div>
      </div>

      {/* Column 3: Active Intelligence Feed */}
      <div>
         <div style={{ background: 'var(--surface)', border: '1px solid var(--outline-variant)', borderRadius: '12px', padding: '24px', height: '100%' }}>
            <h3 style={{ fontSize: '14px', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10B981' }} />
              Active Intelligence
            </h3>
            
            <div style={{ position: 'relative', borderLeft: '1px solid var(--surface-container-high)', marginLeft: '4px' }}>
               <ActivityFeedItem 
                 title="Application Submitted" 
                 desc="Agent successfully filled Meta's Workday portal for 'Sr. Backend Role'." 
                 time="Just now" 
               />
               <ActivityFeedItem 
                 title="Referral Request Drafted" 
                 desc="Drafted an introduction email to Sarah Jenkins at Deloitte." 
                 time="45 mins ago" 
               />
               <ActivityFeedItem 
                 title="Market Scan Complete" 
                 desc="Analyzed 4,203 open roles. 12 added to your discovery queue." 
                 time="2 hours ago" 
               />
               <ActivityFeedItem 
                 title="Portfolio Analysis" 
                 desc="Your latest GitHub repo (Node-Cache) boosted your backend match probability by 4%." 
                 time="Yesterday, 14:20" 
                 isPending
               />
            </div>

            <GlowingButton style={{ width: '100%', marginTop: '32px', fontSize: '13px', padding: '10px' }}>
              Open Command Center
            </GlowingButton>
         </div>
      </div>

    </div>
  );
}
