import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, User, Send, FileText, Check, Copy } from 'lucide-react';
import GlassPanel from '../components/ui/GlassPanel';
import GlowingButton from '../components/ui/GlowingButton';

export default function CareerCopilotPage() {
  const [messages, setMessages] = useState([
    { id: 1, sender: 'bot', text: 'Command Center initialized. State your objective (e.g., "Draft referral for Sarah at Deloitte via LinkedIn").' }
  ]);
  const [input, setInput] = useState('');
  const [activeArtifact, setActiveArtifact] = useState(null);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newMsg = { id: Date.now(), sender: 'user', text: input };
    setMessages(prev => [...prev, newMsg]);
    setInput('');

    setTimeout(() => {
      let botResponse = "Executing query... analyzing network graphs.";
      
      if (input.toLowerCase().includes('deloitte')) {
        botResponse = "Target acquired: Sarah Jenkins (Deloitte). I've generated a personalized referral draft based on your mutual connection at University of Washington and her recent posts about GraphQL architecture. Please review the artifact in the side panel.";
        setActiveArtifact({
          title: 'Referral Request - Sarah Jenkins',
          type: 'LinkedIn Message',
          content: `Hi Sarah,\n\nI noticed we both went to UW and I saw your recent post on Deloitte's new GraphQL migration. I've been working extensively with GraphQL and React over the past three years.\n\nI'm very interested in the Senior Backend role currently open on your team. Would you be open to a brief chat to discuss how my background might align with the team's goals?\n\nBest,\nRitesh`
        });
      }

      setMessages(prev => [...prev, { id: Date.now()+1, sender: 'bot', text: botResponse }]);
    }, 1200);
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(400px, 1.5fr) 1fr', gap: '32px', height: 'calc(100vh - 100px)' }}>
      
      {/* Left Column: Command Chat */}
      <GlassPanel intensity="high" style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: 0, overflow: 'hidden' }}>
         <div style={{ padding: '16px 24px', background: 'var(--surface)', borderBottom: '1px solid var(--outline-variant)', display: 'flex', alignItems: 'center', gap: '12px' }}>
           <Bot size={20} color="var(--primary)" />
           <span style={{ fontWeight: 600, fontSize: '14px' }}>Execution Thread</span>
         </div>
         
         <div style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px', background: 'var(--bg)' }}>
            {messages.map(msg => (
              <motion.div 
                key={msg.id}
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                style={{
                  display: 'flex',
                  gap: '12px',
                  alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                  flexDirection: msg.sender === 'user' ? 'row-reverse' : 'row',
                  maxWidth: '85%'
                }}
              >
                <div style={{
                  width: '28px', height: '28px', borderRadius: '4px', flexShrink: 0,
                  background: msg.sender === 'user' ? 'var(--surface-container)' : 'var(--primary)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  border: msg.sender === 'user' ? '1px solid var(--outline-variant)' : 'none'
                }}>
                  {msg.sender === 'user' ? <User size={14} color="var(--on-surface)" /> : <Bot size={14} color="var(--on-primary)" />}
                </div>
                
                <div style={{
                  padding: '12px 16px',
                  borderRadius: '8px',
                  background: msg.sender === 'user' ? 'var(--surface)' : 'var(--surface-container-high)',
                  border: '1px solid var(--outline-variant)',
                  color: 'var(--on-surface)',
                  fontSize: '13px',
                  lineHeight: 1.6,
                  fontFamily: msg.sender === 'bot' ? 'JetBrains Mono' : 'Inter'
                }}>
                  {msg.text}
                </div>
              </motion.div>
            ))}
         </div>

         <div style={{ padding: '20px', background: 'var(--surface)', borderTop: '1px solid var(--outline-variant)' }}>
            <form onSubmit={handleSend} style={{ display: 'flex', gap: '12px' }}>
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Initialize command sequence..."
                style={{
                  flex: 1,
                  padding: '12px 16px',
                  borderRadius: '6px',
                  background: 'var(--surface-container)',
                  border: '1px solid var(--outline-variant)',
                  color: 'var(--on-surface)',
                  fontSize: '13px',
                  fontFamily: 'JetBrains Mono',
                  outline: 'none',
                  transition: 'border 0.2s',
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--secondary)'}
                onBlur={(e) => e.target.style.borderColor = 'var(--outline-variant)'}
              />
              <GlowingButton type="submit" disabled={!input.trim()} style={{ borderRadius: '6px', padding: '12px', background: 'var(--primary)', color: 'var(--on-primary)' }}>
                <Send size={16} />
              </GlowingButton>
            </form>
         </div>
      </GlassPanel>

      {/* Right Column: Active Artifact Viewer */}
      <GlassPanel intensity="highest" style={{ background: 'var(--surface)', padding: 0, display: 'flex', flexDirection: 'column' }}>
         {activeArtifact ? (
           <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
             <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--outline-variant)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
               <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                 <FileText size={16} color="var(--secondary)" />
                 <div>
                   <div style={{ fontSize: '13px', fontWeight: 600 }}>{activeArtifact.title}</div>
                   <div style={{ fontSize: '11px', color: 'var(--on-surface-variant)', textTransform: 'uppercase' }}>{activeArtifact.type}</div>
                 </div>
               </div>
               <div style={{ display: 'flex', gap: '8px' }}>
                 <button style={{ background: 'none', border: '1px solid var(--outline-variant)', padding: '6px', borderRadius: '4px', cursor: 'pointer', color: 'var(--on-surface-variant)' }}><Copy size={14}/></button>
               </div>
             </div>
             
             <div style={{ padding: '24px', flex: 1, overflowY: 'auto' }}>
               <div style={{
                 padding: '24px',
                 background: 'var(--surface-container-low)',
                 border: '1px solid var(--outline-variant)',
                 borderRadius: '8px',
                 fontSize: '13px',
                 lineHeight: 1.8,
                 whiteSpace: 'pre-wrap',
                 color: 'var(--on-surface)',
                 fontFamily: 'Inter'
               }}>
                 {activeArtifact.content}
               </div>

               <div style={{ marginTop: '24px', display: 'flex', gap: '12px' }}>
                 <GlowingButton style={{ flex: 1, background: '#10B981', color: 'white', justifyContent: 'center' }}>
                    <Check size={16} style={{ marginRight: '8px' }}/> Approve & Dispatch
                 </GlowingButton>
               </div>
             </div>
           </motion.div>
         ) : (
           <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--on-surface-variant)' }}>
             <FileText size={32} style={{ marginBottom: '16px', opacity: 0.5 }}/>
             <div style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>No active artifact</div>
           </div>
         )}
      </GlassPanel>

    </div>
  );
}
