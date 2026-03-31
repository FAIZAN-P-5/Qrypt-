import React from 'react';
import PropTypes from 'prop-types';
import { Trash2, QrCode, Clock, Link } from 'lucide-react';

function History({ history, onDelete, onClear }) {
  if (history.length === 0) {
    return (
      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        justifyContent: 'center', padding: '4rem 2rem', gap: '1rem',
        color: 'var(--text-muted)',
      }}>
        <div style={{ width: '64px', height: '64px', borderRadius: '18px', background: 'var(--bg-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-color)' }}>
          <QrCode size={28} style={{ opacity: 0.4 }} />
        </div>
        <p style={{ fontWeight: '600', color: 'var(--text-main)', fontSize: '1rem', margin: 0 }}>No history yet</p>
        <p style={{ fontSize: '0.875rem', margin: 0 }}>Generated QR codes will appear here.</p>
      </div>
    );
  }

  return (
    <div>
      {/* Header row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
          <strong style={{ color: 'var(--text-main)' }}>{history.length}</strong> QR code{history.length !== 1 ? 's' : ''} generated
        </p>
        <button
          onClick={onClear}
          style={{
            background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)',
            color: '#EF4444', padding: '6px 14px', borderRadius: '8px',
            fontSize: '0.82rem', fontWeight: '600', cursor: 'pointer', fontFamily: 'inherit',
            transition: 'all 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.18)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(239,68,68,0.1)'}
        >
          Clear All
        </button>
      </div>

      {/* List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {history.map((item, index) => (
          <div
            key={item.id}
            style={{
              display: 'flex', alignItems: 'center', gap: '1rem',
              padding: '1rem 1.25rem',
              background: 'var(--bg-color)',
              borderRadius: '14px',
              border: '1px solid var(--border-color)',
              transition: 'border-color 0.2s',
              animation: 'fadeIn 0.3s ease-out',
            }}
          >
            {/* Index badge */}
            <div style={{
              width: '36px', height: '36px', borderRadius: '10px', flexShrink: 0,
              background: 'linear-gradient(135deg, #2563EB1A, #7C3AED1A)',
              border: '1px solid var(--border-color)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--accent)', fontWeight: '700', fontSize: '0.85rem',
            }}>
              {history.length - index}
            </div>

            {/* Content */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '3px' }}>
                <Link size={13} color="var(--text-muted)" />
                <span style={{
                  fontSize: '0.9rem', fontWeight: '600', color: 'var(--text-main)',
                  overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                  maxWidth: '100%',
                }}>
                  {item.text}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <Clock size={11} color="var(--text-muted)" />
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{item.date}</span>
              </div>
            </div>

            {/* Delete */}
            <button
              onClick={() => onDelete(item.id)}
              title="Delete"
              style={{
                background: 'transparent', border: 'none', color: 'var(--text-muted)',
                cursor: 'pointer', padding: '6px', borderRadius: '8px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.2s', flexShrink: 0,
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.1)'; e.currentTarget.style.color = '#EF4444'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-muted)'; }}
            >
              <Trash2 size={17} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

History.propTypes = {
  history: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.number.isRequired,
    text: PropTypes.string.isRequired,
    date: PropTypes.string.isRequired,
  })).isRequired,
  onDelete: PropTypes.func.isRequired,
  onClear: PropTypes.func.isRequired,
};

export default History;
