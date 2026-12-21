import { Link } from 'react-router-dom';
import { ArrowRight, Check, Heart, Sparkles, Video } from 'lucide-react';
import showcase from '@/assets/SkillSwap_App_Design_Showcase.png';
import { LogoMark } from '@/components/Visuals';

const steps = [
  { icon: Sparkles, number: '01', title: 'Share your curiosity', detail: 'Tell us what you know and what you have been meaning to learn.' },
  { icon: Heart, number: '02', title: 'Find your kind of people', detail: 'Discover thoughtful matches based on complementary skills and interests.' },
  { icon: Video, number: '03', title: 'Make time to swap', detail: 'Meet in a live room, start a conversation, or join a community ritual.' },
];

export default function Landing() {
  return (
    <div className="landing-page">
      <header className="landing-nav page-width">
        <Link to="/" className="logo-link"><LogoMark /></Link>
        <nav><a href="#how-it-works">How it works</a><a href="#community">Community</a><Link to="/login" className="nav-login">Log in</Link><Link to="/signup" className="button button-primary">Get started <ArrowRight size={16} /></Link></nav>
      </header>
      <main>
        <section className="hero page-width">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> Learn together, grow together</div>
            <h1>Find the people who make <em>learning</em> feel easy.</h1>
            <p className="hero-intro">SkillSwap is a warm, curious place to trade what you know for what you want to learn next.</p>
            <div className="hero-actions"><Link to="/signup" className="button button-primary button-large">Start swapping <ArrowRight size={17} /></Link><Link to="/discover" className="text-link">Explore the community <ArrowRight size={15} /></Link></div>
            <div className="hero-proof"><div className="proof-avatars"><span className="avatar avatar-sm avatar-blue">AS</span><span className="avatar avatar-sm avatar-coral">DK</span><span className="avatar avatar-sm avatar-gold">RN</span><span className="avatar avatar-sm avatar-teal">+4k</span></div><span>Join 4,200+ curious people swapping skills</span></div>
          </div>
          <div className="hero-art">
            <div className="hero-orb orb-one" /><div className="hero-orb orb-two" />
            <div className="hero-card hero-card-main"><img src={showcase} alt="SkillSwap app inspiration" /><div className="hero-card-caption"><span><Sparkles size={14} /> Designed for real curiosity</span><strong>One small exchange can change your week.</strong></div></div>
            <div className="floating-note note-match"><span className="note-icon"><Heart size={15} fill="currentColor" /></span><div><strong>New match</strong><span>95% with Aarav</span></div></div>
            <div className="floating-note note-session"><span className="note-icon note-icon-teal"><Video size={15} /></span><div><strong>Live session</strong><span>Starts in 24 minutes</span></div></div>
          </div>
        </section>
        <section id="community" className="signal-row page-width"><div><strong>Skills are better when shared.</strong><span>From first drafts to deep dives, there is room for every kind of learner.</span></div><div className="signal-stat"><b>4.2k</b><span>active learners</span></div><div className="signal-stat"><b>18k</b><span>skills exchanged</span></div><div className="signal-stat"><b>92%</b><span>feel more motivated</span></div></section>
        <section id="how-it-works" className="steps-section page-width"><div className="section-heading landing-heading"><div><div className="eyebrow">A better way to learn</div><h2>Less pressure. More <em>progress.</em></h2></div><p>Because the best teachers are still learning, too.</p></div><div className="step-grid">{steps.map(({ icon: Icon, number, title, detail }) => <article className="step-card" key={number}><span className="step-number">{number}</span><div className="step-icon"><Icon size={20} /></div><h3>{title}</h3><p>{detail}</p><ArrowRight className="step-arrow" size={18} /></article>)}</div></section>
        <section className="quote-section page-width"><div className="quote-mark">“</div><blockquote>SkillSwap gave my creative energy somewhere to go. I came for a typography lesson and left with a new friend.</blockquote><div className="quote-author"><span className="avatar avatar-sm avatar-plum">MC</span><span><strong>Maya Chen</strong><small>Illustrator & Sunday sketcher</small></span></div></section>
        <section className="landing-cta page-width"><div><div className="eyebrow">Your next exchange is out there</div><h2>Bring one skill.<br /><em>Leave with another.</em></h2></div><div><p>Join a community where learning is a two-way street.</p><Link to="/signup" className="button button-light button-large">Create your free profile <ArrowRight size={17} /></Link><small><Check size={14} /> No awkward networking required</small></div></section>
      </main>
      <footer className="landing-footer page-width"><LogoMark /><span>© 2025 SkillSwap. Built for curious people.</span><div><a href="#how-it-works">How it works</a><Link to="/login">Log in</Link></div></footer>
    </div>
  );
}
