import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../hooks/useAuth.js';
import { useData } from '../../context/DataContext.jsx';
import { COLORS, FONT, RADIUS } from '../../config/theme.js';
import { generateId } from '../../utils/helpers.js';
import ChatSidebar from './ChatSidebar.jsx';
import ChatBubble from './ChatBubble.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';
import { AvatarCircle } from '../../components/layout/Sidebar.jsx';

export default function PesanPage() {
  const { user } = useAuth();
  const { employees, messages, setMessages } = useData();
  
  const [activeContactId, setActiveContactId] = useState(null);
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef(null);

  // Daftar kontak = semua karyawan kecuali diri sendiri
  const contacts = employees.filter(e => e.id !== user?.id);

  // Ambil pesan untuk kontak aktif
  const activeMessages = messages.filter(
    m => (m.fromId === activeContactId && m.toId === user?.id) || 
         (m.toId === activeContactId && m.fromId === user?.id)
  ).sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));

  const activeContact = employees.find(e => e.id === activeContactId);

  // Tandai pesan sebagai dibaca saat kontak dipilih atau ada pesan masuk
  useEffect(() => {
    if (activeContactId) {
      const hasUnread = messages.some(m => m.fromId === activeContactId && m.toId === user?.id && !m.dibaca);
      if (hasUnread) {
        setMessages(prev => prev.map(m => {
          if (m.fromId === activeContactId && m.toId === user?.id && !m.dibaca) {
            return { ...m, dibaca: true };
          }
          return m;
        }));
      }
    }
  }, [activeContactId, messages, user?.id, setMessages]);

  // Auto-scroll ke bawah saat ada pesan baru
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeMessages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputText.trim() || !activeContactId) return;

    const newMsg = {
      id: generateId('MSG'),
      fromId: user.id,
      toId: activeContactId,
      isi: inputText.trim(),
      timestamp: new Date().toISOString(),
      dibaca: false,
    };

    setMessages(prev => [...prev, newMsg]);
    setInputText('');
  };

  return (
    <div style={{
      display: 'flex',
      height: 'calc(100vh - 112px)', // 100vh - topbar - padding
      backgroundColor: COLORS.BG_WHITE,
      borderRadius: RADIUS.LG,
      border: `1px solid ${COLORS.BORDER}`,
      overflow: 'hidden',
      boxShadow: COLORS.CARD_SHADOW,
    }}>
      {/* Sidebar Kontak */}
      <ChatSidebar 
        contacts={contacts}
        activeContactId={activeContactId}
        onSelectContact={setActiveContactId}
        messages={messages}
        currentUser={user}
      />

      {/* Area Chat */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#F8FAFC' }}>
        {activeContactId ? (
          <>
            {/* Chat Header */}
            <div style={{
              padding: '16px 24px',
              borderBottom: `1px solid ${COLORS.BORDER}`,
              backgroundColor: COLORS.BG_WHITE,
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
            }}>
              <AvatarCircle initials={activeContact.fotoPlaceholder} size={40} />
              <div>
                <h3 style={{ fontSize: FONT.SIZE_BASE, fontWeight: FONT.WEIGHT_BOLD, color: COLORS.TEXT_PRIMARY }}>
                  {activeContact.nama}
                </h3>
                <p style={{ fontSize: FONT.SIZE_XS, color: COLORS.TEXT_SECONDARY }}>
                  {activeContact.jabatan} • {activeContact.departemen}
                </p>
              </div>
            </div>

            {/* Chat Messages */}
            <div style={{ flex: 1, padding: '24px', overflowY: 'auto' }}>
              {activeMessages.length === 0 ? (
                <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center' }}>
                  <EmptyState 
                    icon="👋" 
                    message={`Mulai obrolan dengan ${activeContact.nama.split(' ')[0]}`} 
                    description="Kirim pesan pertama Anda sekarang."
                  />
                </div>
              ) : (
                activeMessages.map(msg => (
                  <ChatBubble 
                    key={msg.id} 
                    message={msg} 
                    isMe={msg.fromId === user.id} 
                  />
                ))
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Chat Input */}
            <div style={{ padding: '20px', backgroundColor: COLORS.BG_WHITE, borderTop: `1px solid ${COLORS.BORDER}` }}>
              <form onSubmit={handleSendMessage} style={{ display: 'flex', gap: '12px' }}>
                <input
                  type="text"
                  value={inputText}
                  onChange={e => setInputText(e.target.value)}
                  placeholder="Ketik pesan..."
                  style={{
                    flex: 1,
                    padding: '12px 16px',
                    borderRadius: RADIUS.FULL,
                    border: `1px solid ${COLORS.BORDER}`,
                    fontSize: FONT.SIZE_SM,
                    outline: 'none',
                    backgroundColor: '#F1F5F9',
                  }}
                />
                <button
                  type="submit"
                  disabled={!inputText.trim()}
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    border: 'none',
                    backgroundColor: inputText.trim() ? COLORS.PRIMARY : COLORS.BORDER,
                    color: COLORS.TEXT_WHITE,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: inputText.trim() ? 'pointer' : 'not-allowed',
                    fontSize: '1.2rem',
                    transition: 'background-color 0.2s',
                  }}
                  title="Kirim Pesan"
                >
                  ➤
                </button>
              </form>
            </div>
          </>
        ) : (
          <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center' }}>
            <EmptyState 
              icon="💬" 
              message="Pilih Kontak" 
              description="Pilih kontak di sebelah kiri untuk memulai obrolan."
            />
          </div>
        )}
      </div>
    </div>
  );
}
