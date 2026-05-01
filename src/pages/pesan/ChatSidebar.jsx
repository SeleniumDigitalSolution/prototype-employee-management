import { COLORS, FONT, RADIUS } from '../../config/theme.js';
import { AvatarCircle } from '../../components/layout/Sidebar.jsx';

export default function ChatSidebar({ contacts, activeContactId, onSelectContact, messages, currentUser }) {
  // Hitung unread messages per kontak
  const getUnreadCount = (contactId) => {
    return messages.filter(m => m.fromId === contactId && m.toId === currentUser.id && !m.dibaca).length;
  };

  // Dapatkan pesan terakhir
  const getLastMessage = (contactId) => {
    const contactMessages = messages.filter(
      m => (m.fromId === contactId && m.toId === currentUser.id) || 
           (m.toId === contactId && m.fromId === currentUser.id)
    );
    if (contactMessages.length === 0) return null;
    return contactMessages.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))[0];
  };

  // Urutkan kontak: yang ada unread paling atas, lalu berdasarkan pesan terbaru
  const sortedContacts = [...contacts].sort((a, b) => {
    const unreadA = getUnreadCount(a.id);
    const unreadB = getUnreadCount(b.id);
    if (unreadA !== unreadB) return unreadB - unreadA; // Unread first

    const lastMsgA = getLastMessage(a.id);
    const lastMsgB = getLastMessage(b.id);
    if (!lastMsgA && !lastMsgB) return 0;
    if (!lastMsgA) return 1;
    if (!lastMsgB) return -1;
    return new Date(lastMsgB.timestamp) - new Date(lastMsgA.timestamp);
  });

  return (
    <div style={{
      width: '300px',
      backgroundColor: COLORS.BG_WHITE,
      borderRight: `1px solid ${COLORS.BORDER}`,
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
    }}>
      <div style={{ padding: '20px', borderBottom: `1px solid ${COLORS.BORDER}` }}>
        <h2 style={{ fontSize: FONT.SIZE_BASE, fontWeight: FONT.WEIGHT_BOLD, color: COLORS.TEXT_PRIMARY }}>
          Pesan Tim
        </h2>
        <p style={{ fontSize: FONT.SIZE_XS, color: COLORS.TEXT_MUTED, marginTop: '4px' }}>
          Pilih kontak untuk mulai chat
        </p>
      </div>

      <div style={{ flex: 1, overflowY: 'auto' }}>
        {sortedContacts.map(contact => {
          const isActive = activeContactId === contact.id;
          const unreadCount = getUnreadCount(contact.id);
          const lastMsg = getLastMessage(contact.id);
          const isMeLast = lastMsg?.fromId === currentUser.id;

          return (
            <div
              key={contact.id}
              onClick={() => onSelectContact(contact.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '16px 20px',
                borderBottom: `1px solid ${COLORS.BORDER}`,
                backgroundColor: isActive ? '#EFF6FF' : 'transparent',
                cursor: 'pointer',
                transition: 'background-color 0.2s',
                borderLeft: isActive ? `4px solid ${COLORS.PRIMARY}` : '4px solid transparent',
              }}
              onMouseEnter={e => { if (!isActive) e.currentTarget.style.backgroundColor = '#F8FAFC'; }}
              onMouseLeave={e => { if (!isActive) e.currentTarget.style.backgroundColor = 'transparent'; }}
            >
              <AvatarCircle initials={contact.fotoPlaceholder} size={40} />
              
              <div style={{ flex: 1, overflow: 'hidden' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2px' }}>
                  <div style={{ fontSize: FONT.SIZE_SM, fontWeight: unreadCount > 0 ? FONT.WEIGHT_BOLD : FONT.WEIGHT_MEDIUM, color: COLORS.TEXT_PRIMARY }}>
                    {contact.nama.split(' ')[0]}
                  </div>
                  {unreadCount > 0 && (
                    <div style={{
                      backgroundColor: COLORS.PRIMARY,
                      color: COLORS.TEXT_WHITE,
                      fontSize: '0.65rem',
                      fontWeight: FONT.WEIGHT_BOLD,
                      padding: '2px 6px',
                      borderRadius: RADIUS.FULL,
                    }}>
                      {unreadCount}
                    </div>
                  )}
                </div>
                
                <div style={{
                  fontSize: '0.75rem',
                  color: unreadCount > 0 ? COLORS.TEXT_PRIMARY : COLORS.TEXT_MUTED,
                  fontWeight: unreadCount > 0 ? FONT.WEIGHT_MEDIUM : FONT.WEIGHT_NORMAL,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}>
                  {lastMsg ? (
                    <>
                      {isMeLast && <span style={{ color: COLORS.PRIMARY }}>Anda: </span>}
                      {lastMsg.isi}
                    </>
                  ) : (
                    <span style={{ fontStyle: 'italic' }}>Belum ada pesan</span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
