import { type ReactNode } from 'react';
import { ArrowUpRight, Check, GraduationCap, Sparkles } from 'lucide-react';
import type { Accent, User } from '@/data/mockData';

export function LogoMark({ compact = false }: { compact?: boolean }) {
  return (
    <div className="brand-lockup" aria-label="SkillSwap">
      <span className="brand-mark"><GraduationCap size={compact ? 19 : 22} strokeWidth={2.5} /></span>
      {!compact && <span>Skill<span>Swap</span></span>}
    </div>
  );
}

export function Avatar({ user, size = 'md', online = false }: { user: User; size?: 'sm' | 'md' | 'lg' | 'xl'; online?: boolean }) {
  return (
    <span className={`avatar avatar-${size} avatar-${user.accent}`} aria-label={user.name}>
      {user.initials}
      {online && <i className="online-dot" />}
    </span>
  );
}

export function SkillPill({ children, tone = 'neutral' }: { children: ReactNode; tone?: Accent | 'neutral' }) {
  return <span className={`skill-pill pill-${tone}`}>{children}</span>;
}

export function MatchBadge({ match }: { match: number }) {
  return <span className="match-badge"><Sparkles size={12} /> {match}% match</span>;
}

export function SectionHeading({ eyebrow, title, detail, action }: { eyebrow?: string; title: string; detail?: string; action?: ReactNode }) {
  return (
    <div className="section-heading">
      <div>
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        <h2>{title}</h2>
        {detail && <p>{detail}</p>}
      </div>
      {action}
    </div>
  );
}

export function EmptyState({ icon, title, detail, action }: { icon: ReactNode; title: string; detail: string; action?: ReactNode }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{detail}</p>
      {action}
    </div>
  );
}

export function Button({ children, variant = 'primary', icon, onClick, type = 'button', className = '', disabled = false }: { children: ReactNode; variant?: 'primary' | 'secondary' | 'ghost' | 'soft' | 'danger'; icon?: ReactNode; onClick?: () => void; type?: 'button' | 'submit'; className?: string; disabled?: boolean }) {
  return <button type={type} className={`button button-${variant} ${className}`} onClick={onClick} disabled={disabled}>{children}{icon && <span className="button-icon">{icon}</span>}</button>;
}

export function Verified() {
  return <span className="verified" title="Verified profile"><Check size={11} strokeWidth={3} /></span>;
}

export function LinkArrow() {
  return <ArrowUpRight size={15} />;
}
