'use client';

import { useState } from "react";
import { Search, Play, Plus, Menu, X, Clapperboard, Film, Users, Sparkles } from "lucide-react";

const films = [
  { title: "میان‌ستاره‌ای", year: "۲۰۱۴", genre: "علمی‌تخیلی", tone: "poster-one", rating: "8.7" },
  { title: "شهر خدا", year: "۲۰۰۲", genre: "جنایی", tone: "poster-two", rating: "8.6" },
  { title: "ورود", year: "۲۰۱۶", genre: "درام / علمی‌تخیلی", tone: "poster-three", rating: "7.9" },
  { title: "شوالیه تاریکی", year: "۲۰۰۸", genre: "اکشن / جنایی", tone: "poster-four", rating: "9.0" },
  { title: "جزیره شاتر", year: "۲۰۱۰", genre: "معمایی", tone: "poster-five", rating: "8.2" }
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [slide, setSlide] = useState(0);
  const featured = [
    { eyebrow: "انتخاب ویژه اونیکس", title: "سینما، فراتر از تماشا", desc: "فیلم‌ها را کشف کن، اتاق خصوصی بساز و تجربه تماشا را با دیگران به اشتراک بگذار." },
    { eyebrow: "تماشای گروهی", title: "فاصله‌ها مهم نیستند", desc: "یک اتاق خصوصی بساز و برای تماشای هماهنگ، دوستانت را دعوت کن." },
    { eyebrow: "دنیای فیلم", title: "داستان بعدی را پیدا کن", desc: "در میان ژانرها و پیشنهادهای سینمایی، انتخاب بعدی‌ات را پیدا کن." }
  ];
  const filtered = films.filter(f => f.title.includes(query.trim()));
  return (
    <main>
      <header className="topbar">
        <button className="icon-btn mobile-only" aria-label="منو" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
        <a className="brand" href="#"><span>ONYX</span><small>MOVIE</small></a>
        <nav className={menuOpen ? "nav open" : "nav"}>
          <a href="#discover">کشف فیلم</a><a href="#rooms">اتاق‌های تماشا</a><a href="#genres">ژانرها</a>
        </nav>
        <div className="top-actions"><button className="ghost-btn">ورود</button><button className="silver-btn">ثبت‌نام</button></div>
      </header>

      <section className="hero">
        <div className="hero-glow" />
        <div className="hero-content">
          <div className="eyebrow"><span className="dot"/> {featured[slide].eyebrow}</div>
          <h1>{featured[slide].title}</h1>
          <p>{featured[slide].desc}</p>
          <div className="hero-actions"><a className="silver-btn large" href="#discover"><Play size={17} fill="currentColor"/> شروع کشف</a><a className="outline-btn large" href="#rooms"><Plus size={18}/> ساخت اتاق</a></div>
          <div className="slider-dots">{featured.map((_,i)=><button key={i} aria-label={`اسلاید ${i+1}`} className={slide===i?"active":""} onClick={()=>setSlide(i)}/>)}</div>
        </div>
        <div className="hero-mark">O<span>.</span></div>
        <div className="hero-caption">A PRIVATE CINEMA EXPERIENCE</div>
      </section>

      <section className="search-wrap" id="discover">
        <div className="section-heading"><div><span className="eyebrow">کتابخانه سینمایی</span><h2>چی تماشا کنیم؟</h2></div><span className="muted">نسخه نمایشی رابط کاربری</span></div>
        <label className="searchbox"><Search size={20}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="جست‌وجوی فیلم در نمونه نمایشی..."/></label>
        <div className="film-grid">{filtered.map(f=><article className="film-card" key={f.title}><div className={`poster ${f.tone}`}><span className="poster-rating">★ {f.rating}</span><span className="poster-title">{f.title}</span></div><div className="film-meta"><strong>{f.title}</strong><span>{f.year} · {f.genre}</span></div></article>)}</div>
        {filtered.length===0 && <p className="empty">فیلمی در نمونه نمایشی پیدا نشد.</p>}
      </section>

      <section className="genre-section" id="genres"><div className="section-heading"><div><span className="eyebrow">بر اساس حال‌وهوا</span><h2>جهان‌های متفاوت</h2></div></div><div className="genre-grid"><div className="genre-card crime"><Film/><b>جنایی و معمایی</b></div><div className="genre-card sci"><Sparkles/><b>علمی‌تخیلی</b></div><div className="genre-card drama"><Clapperboard/><b>درام</b></div><div className="genre-card action"><Play/><b>اکشن</b></div></div></section>

      <section className="watch-section" id="rooms"><div className="watch-icon"><Users size={27}/></div><div><span className="eyebrow">ONYX WATCH PARTY</span><h2>تماشای مشترک، در یک اتاق خصوصی</h2><p>این بخش در نسخه فعلی نمایشی است؛ ساخت اتاق و همگام‌سازی ویدئو هنوز پیاده‌سازی نشده‌اند.</p></div><button className="silver-btn" onClick={()=>alert("قابلیت اتاق تماشا در نسخه بعدی پیاده‌سازی می‌شود.")}>ساخت اتاق <Plus size={17}/></button></section>
      <footer><a className="brand footer-brand" href="#"><span>ONYX</span><small>MOVIE</small></a><p>یک تجربه سینمایی در حال ساخته‌شدن</p><small>© 2026 ONYX MOVIE · نسخه اولیه رابط کاربری</small></footer>
    </main>
  );
}
