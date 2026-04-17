import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, AlertTriangle, CheckCircle2, FileText, Database, Shield, Zap, MapPin } from 'lucide-react';
import GlassPanel from '../components/ui/GlassPanel';

const dummyJobs = [
  {
    id: 1,
    role: "AI Integration Engineer",
    company: "Google",
    salary: "$180k - $240k",
    location: "Remote",
    match: 94,
    compatibilityNote: "You have strong React/Node skills, but this role requires Python. We recommend completing the 'Python for AI' crash course by next week to boost approval odds.",
    missingSkills: ["Python", "Tensorflow"],
    radar: { "Architecture": 90, "Frontend": 100, "Backend": 85, "ML/AI": 40 }
  },
  {
    id: 2,
    role: "Senior Frontend Developer",
    company: "Vercel",
    salary: "$160k - $210k",
    location: "New York / Hybrid",
    match: 98,
    compatibilityNote: "Perfect match based on your recent Next.js open source contributions. Highly recommended to swipe right.",
    missingSkills: [],
    radar: { "Architecture": 95, "Frontend": 98, "Backend": 80, "ML/AI": 60 }
  }
];

export default function SwipeDiscoveryPage() {
  const [cards, setCards] = useState(dummyJobs);
  const [direction, setDirection] = useState(null);

  const handleSwipe = (dir) => {
    setDirection(dir);
    setTimeout(() => {
      setCards(cards.slice(1));
      setDirection(null);
    }, 300);
  };

  if (cards.length === 0) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '60vh' }}>
        <CheckCircle2 color="var(--primary)" size={48} style={{ marginBottom: '24px' }}/>
        <h2 style={{ fontSize: '24px' }}>Queue Empty</h2>
        <p style={{ color: 'var(--on-surface-variant)', fontSize: '14px' }}>Algorithms are scanning for your next batch.</p>
      </div>
    );
  }

  const activeCard = cards[0];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr minmax(300px, 1fr)', gap: '32px', height: 'calc(100vh - 120px)' }}>
      
      {/* Left Data Column */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <h2 style={{ fontSize: '24px' }}>Dossier Review</h2>
        <GlassPanel intensity="low" style={{ padding: '24px', flex: 1, border: '1px solid var(--outline-variant)' }}>
           <h3 style={{ fontSize: '13px', textTransform: 'uppercase', color: 'var(--on-surface-variant)', marginBottom: '16px', letterSpacing: '0.05em' }}>ATS Vector Analysis</h3>
           
           <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
             {Object.entries(activeCard.radar).map(([skill, val]) => (
               <div key={skill}>
                 <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '6px' }}><span style={{ fontWeight: 600 }}>{skill}</span> <span>{val}%</span></div>
                 <div style={{ height: '4px', background: 'var(--surface-container)', borderRadius: '2px' }}><div style={{ width: `${val}%`, height: '100%', background: val < 50 ? 'var(--tertiary)' : 'var(--secondary)' }}/></div>
               </div>
             ))}
           </div>

           <div style={{ background: 'var(--surface)', border: '1px solid var(--outline-variant)', borderRadius: '8px', padding: '16px' }}>
             <h4 style={{ fontSize: '12px', color: 'var(--primary)', marginBottom: '12px' }}><FileText size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '6px' }}/> Extracted JD Tokens</h4>
             <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
               {['High Availability', 'React', 'Microservices', 'GraphQL'].map(t => (
                 <span key={t} style={{ fontSize: '11px', background: 'var(--surface-container-low)', padding: '4px 8px', borderRadius: '4px', border: '1px solid var(--surface-container-high)' }}>{t}</span>
               ))}
             </div>
           </div>
        </GlassPanel>
      </div>

      {/* Swipe Area */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
          <motion.div
            key={activeCard.id}
            initial={{ opacity: 1, x: 0, scale: 1 }}
            animate={
              direction === 'left' ? { opacity: 0, x: -200, rotate: -10, scale: 0.95 }
              : direction === 'right' ? { opacity: 0, x: 200, rotate: 10, scale: 0.95 }
              : { opacity: 1, x: 0, scale: 1 }
            }
            transition={{ duration: 0.3 }}
            style={{ width: '100%', height: '100%', position: 'absolute' }}
          >
            <GlassPanel intensity="highest" style={{ width: '100%', height: '90%', display: 'flex', flexDirection: 'column', padding: '40px', background: 'var(--surface)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                <span style={{ background: 'var(--surface-container-low)', border: '1px solid var(--outline-variant)', padding: '6px 12px', borderRadius: '16px', fontSize: '12px', fontWeight: 600 }}>
                  <MapPin size={12} style={{ display: 'inline', marginRight: '4px' }}/> {activeCard.location}
                </span>
                <span style={{ color: 'var(--secondary)', fontWeight: 800, fontSize: '18px' }}>{activeCard.match}% MAT</span>
              </div>
              
              <h2 style={{ fontSize: '36px', marginTop: '16px', marginBottom: '8px', lineHeight: 1.2 }}>{activeCard.role}</h2>
              <h3 style={{ color: 'var(--on-surface-variant)', fontSize: '20px', fontWeight: 500, marginBottom: '24px' }}>{activeCard.company}</h3>
              
              <div style={{ display: 'flex', gap: '16px', marginBottom: '32px' }}>
                 <div style={{ padding: '16px', background: 'var(--surface-container-low)', borderRadius: '8px', flex: 1 }}>
                   <div style={{ fontSize: '11px', color: 'var(--on-surface-variant)', textTransform: 'uppercase', marginBottom: '4px' }}>Compensation</div>
                   <div style={{ fontWeight: 600 }}>{activeCard.salary}</div>
                 </div>
                 <div style={{ padding: '16px', background: 'var(--surface-container-low)', borderRadius: '8px', flex: 1 }}>
                   <div style={{ fontSize: '11px', color: 'var(--on-surface-variant)', textTransform: 'uppercase', marginBottom: '4px' }}>Probability</div>
                   <div style={{ fontWeight: 600, color: '#10B981' }}>Extremely High</div>
                 </div>
              </div>

              {/* Compatibility Note */}
              <div style={{ 
                marginTop: 'auto', 
                background: activeCard.missingSkills.length > 0 ? 'rgba(217, 119, 54, 0.05)' : 'rgba(196, 139, 87, 0.05)', 
                borderLeft: `4px solid ${activeCard.missingSkills.length > 0 ? 'var(--tertiary)' : 'var(--secondary)'}`,
                padding: '20px', 
                borderRadius: '0 8px 8px 0' 
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontWeight: 600, fontSize: '13px', color: activeCard.missingSkills.length > 0 ? 'var(--tertiary)' : 'var(--secondary)' }}>
                  {activeCard.missingSkills.length > 0 ? <AlertTriangle size={16} /> : <Zap size={16} />}
                  Strategic Insights
                </div>
                <p style={{ fontSize: '13px', lineHeight: 1.6, color: 'var(--on-surface-variant)' }}>
                  {activeCard.compatibilityNote}
                </p>
              </div>

            </GlassPanel>
          </motion.div>

        {/* Swipe Controls */}
        <div style={{ position: 'absolute', bottom: '0', display: 'flex', gap: '24px', zIndex: 10 }}>
          <motion.button 
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={() => handleSwipe('left')}
            style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--surface)', border: '1px solid var(--outline-variant)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--on-surface-variant)', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
            <X size={24} />
          </motion.button>
          
          <motion.button 
             whileHover={{ scale: 1.05, boxShadow: '0 8px 24px rgba(196, 139, 87, 0.3)' }} whileTap={{ scale: 0.95 }}
             onClick={() => handleSwipe('right')}
             style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--primary)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--on-primary)', boxShadow: '0 4px 12px rgba(74, 59, 50, 0.2)' }}>
            <Heart size={24} />
          </motion.button>
        </div>
      </div>

      {/* Right Column: Next Steps */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div style={{ padding: '24px', background: 'var(--surface-container-high)', borderRadius: '12px' }}>
          <h3 style={{ fontSize: '14px', marginBottom: '16px' }}>If Accepted...</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '13px', color: 'var(--on-surface-variant)', lineHeight: 1.6 }}>
            <li style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}><CheckCircle2 size={16} color="var(--primary)" /> Agent generates tailored resume #4</li>
            <li style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}><CheckCircle2 size={16} color="var(--primary)" /> Agent extracts required Workday credentials</li>
            <li style={{ display: 'flex', gap: '8px' }}><CheckCircle2 size={16} color="var(--primary)" /> Agent submits via backend API bypassing manual entry</li>
          </ul>
        </div>
      </div>
      
    </div>
  );
}
