import { COLORS, FONT, RADIUS } from '../../config/theme.js';
import { formatJam, formatTanggalPendek } from '../../utils/helpers.js';

export default function ChatBubble({ message, isMe }) {
  const d = new Date(message.timestamp);
  const timeStr = formatJam(message.timestamp);
  const dateStr = formatTanggalPendek(message.timestamp);

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: isMe ? 'flex-end' : 'flex-start',
      marginBottom: '16px',
    }}>
      <div style={{
        maxWidth: '75%',
        padding: '12px 16px',
        borderRadius: RADIUS.LG,
        backgroundColor: isMe ? COLORS.PRIMARY : COLORS.BG_WHITE,
        color: isMe ? COLORS.TEXT_WHITE : COLORS.TEXT_PRIMARY,
        border: isMe ? 'none' : `1px solid ${COLORS.BORDER}`,
        boxShadow: COLORS.CARD_SHADOW,
        borderBottomRightRadius: isMe ? '4px' : RADIUS.LG,
        borderBottomLeftRadius: !isMe ? '4px' : RADIUS.LG,
      }}>
        <div style={{ fontSize: FONT.SIZE_SM, lineHeight: 1.5 }}>
          {message.isi}
        </div>
      </div>
      <div style={{
        fontSize: '0.65rem',
        color: COLORS.TEXT_MUTED,
        marginTop: '4px',
        padding: '0 4px',
        display: 'flex',
        alignItems: 'center',
        gap: '6px'
      }}>
        <span>{dateStr} • {timeStr}</span>
        {isMe && (
          <span style={{ color: message.dibaca ? COLORS.PRIMARY : COLORS.TEXT_MUTED }}>
            {message.dibaca ? '✓✓' : '✓'}
          </span>
        )}
      </div>
    </div>
  );
}
