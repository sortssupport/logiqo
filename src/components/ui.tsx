import { useEffect, useState, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { isMuted, onMuteChange, setMuted } from '../lib/sound';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'success';
export function Button({
  variant = 'secondary',
  size = 'md',
  className = '',
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: 'sm' | 'md' | 'lg' }) {
  return <button type="button" className={`btn btn-${variant} btn-${size} ${className}`} {...rest} />;
}

export function Segmented<T extends string | number>({
  options,
  value,
  onChange,
  disabled,
  label,
}: {
  options: readonly { value: NoInfer<T>; label: ReactNode }[] | readonly NoInfer<T>[];
  value: T;
  onChange: (v: T) => void;
  disabled?: boolean;
  label?: string;
}) {
  const opts = (options as readonly unknown[]).map((o) =>
    typeof o === 'object' && o !== null ? (o as { value: T; label: ReactNode }) : { value: o as T, label: String(o) },
  );
  return (
    <div className="segmented-wrap">
      {label && <span className="segmented-label">{label}</span>}
      <div className="segmented" role="radiogroup" aria-label={label}>
        {opts.map((o) => (
          <button
            key={String(o.value)}
            type="button"
            role="radio"
            aria-checked={o.value === value}
            className={o.value === value ? 'active' : ''}
            disabled={disabled}
            onClick={() => onChange(o.value)}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  useEffect(() => {
    if (!open) return;
    const h = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', h, true);
    return () => window.removeEventListener('keydown', h, true);
  }, [open, onClose]);
  if (!open) return null;
  return createPortal(
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h2>{title}</h2>
          <button className="icon-btn" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>,
    document.body,
  );
}

export function Stat({ label, value, tone }: { label: string; value: ReactNode; tone?: 'good' | 'bad' | 'accent' }) {
  return (
    <div className={`stat ${tone ? 'stat-' + tone : ''}`}>
      <span className="stat-label">{label}</span>
      <span className="stat-value">{value}</span>
    </div>
  );
}

/** Overlay panel shown above a game stage (start / pause / game over). */
export function Overlay({ title, children, subtitle }: { title: ReactNode; subtitle?: ReactNode; children?: ReactNode }) {
  return (
    <div className="overlay">
      <div className="overlay-card">
        <h2>{title}</h2>
        {subtitle && <div className="overlay-sub">{subtitle}</div>}
        {children && <div className="overlay-actions">{children}</div>}
      </div>
    </div>
  );
}

export function SoundToggle() {
  const [m, setM] = useState(isMuted());
  useEffect(() => {
    const off = onMuteChange(setM);
    return () => {
      off();
    };
  }, []);
  return (
    <button className="icon-btn" onClick={() => setMuted(!m)} aria-label={m ? 'Unmute sound' : 'Mute sound'} title={m ? 'Sound off' : 'Sound on'}>
      {m ? '🔇' : '🔊'}
    </button>
  );
}

/** On-screen directional pad for touch devices. */
export function DPad({ onPress, onRelease, always }: { always?: boolean; onPress: (d: 'up' | 'down' | 'left' | 'right') => void; onRelease?: (d: 'up' | 'down' | 'left' | 'right') => void }) {
  const b = (d: 'up' | 'down' | 'left' | 'right', label: string) => (
    <button
      className={`dpad-btn dpad-${d}`}
      aria-label={d}
      onPointerDown={(e) => {
        e.preventDefault();
        onPress(d);
      }}
      onPointerUp={() => onRelease?.(d)}
      onPointerLeave={() => onRelease?.(d)}
      onPointerCancel={() => onRelease?.(d)}
    >
      {label}
    </button>
  );
  return (
    <div className={always ? 'dpad' : 'dpad touch-only'}>
      {b('up', '▲')}
      {b('left', '◀')}
      {b('right', '▶')}
      {b('down', '▼')}
    </div>
  );
}
