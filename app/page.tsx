'use client';

import { useEffect, useMemo, useState } from "react";
import { Search, Play, Plus, Menu, X, Clapperboard, Film, Users, Sparkles, Star, ChevronLeft } from "lucide-react";

const movies = [
  { title: "Interstellar", year: 2014, genre: "Sci-Fi", rating: "8.7", poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg" },
  { title: "The Dark Knight", year: 2008, genre: "Action · Crime", rating: "9.0", poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg" },
  { title: "Fight Club", year: 1999, genre: "Drama · Thriller", rating: "8.8", poster: "https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg" },
  { title: "City of God", year: 2002, genre: "Crime · Drama", rating: "8.6", poster: "https://image.tmdb.org/t/p/w500/k7eYdWvhYQyRQoU2TB2A2Xu2TfD.jpg" },
  { title: "Inception", year: 2010, genre: "Sci-Fi · Thriller", rating: "8.8", poster: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg" },
  { title: "The Matrix", year: 1999, genre: "Sci-Fi · Action", rating: "8.7", poster: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg" },
  { title: "Shutter Island", year: 2010, genre: "Mystery · Thriller", rating: "8.2", poster: "https://image.tmdb.org/t/p/w500/4GDy0PHYX3VRXUtwK5ysFbg3kEx.jpg" },
  { title: "The Shawshank Redemption", year: 1994, genre: "Drama", rating: "9.3", poster: "https://image.tmdb.org/t/p/w500/9O7gLzmreU0nGkIB6K3BsJbzvNv.jpg" }
];

const featured = [
  { title: "Interstellar", kicker: "FEATURED FILM", text: "Some journeys take us beyond the stars — and beyond ourselves.", backdrop: "https://image.tmdb.org/t/p/w1280/xJHokMbljvjADYdit5fK5VQsXEG.jpg" },
  { title: "The Dark Knight", kicker: "EDITOR'S PICK", text: "A city on the edge. A story that changed the genre.", backdrop: "https://image.tmdb.org/t/p/w1280/hqkIcbrOHL86UncnHIsH2c0m7p9.jpg" },
  { title: "Inception", kicker: "TONIGHT'S SPOTLIGHT", text: "Enter a world where the line between dreams and reality fades.", backdrop: "https://image.tmdb.org/t/p/w1280/s3TBrRGB1iav7gFOCNx3H31MoES.jpg" }
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setSlide(current => (current + 1) % featured.length), 6000);
    return () => window.clearInterval(timer);
  }, []);

  const filtered = useMemo(() => movies.filter(movie =>
    [movie.title, movie.genre, String(movie.year)].some(value => value.toLowerCase().includes(query.trim().toLowerCase()))
  ), [query]);

  const current = featured[slide];

  return (
    <main>
      <header className="topbar">
        <button className="icon-btn mobile-only" aria-label="Open menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
        <a className="brand" href="#" aria-label="Onyx Movie home"><span>ONYX</span><small>MOVIE</small></a>
        <nav className={menuOpen ? "nav open" : "nav"}>
          <a href="#discover" onClick={() => setMenuOpen(false)}>Discover</a>
          <a href="#rooms" onClick={() => setMenuOpen(false)}>Watch Party</a>
          <a href="#genres" onClick={() => setMenuOpen(false)}>Genres</a>
        </nav>
        <div className="top-actions"><button className="ghost-btn" onClick={() => alert("Account features are coming in a future release.")}>Log in</button><button className="silver-btn" onClick={() => alert("Account features are coming in a future release.")}>Sign up</button></div>
      </header>

      <section className="hero" style={{ backgroundImage: `linear-gradient(90deg, #08090b 4%, rgba(8,9,11,.82) 43%, rgba(8,9,11,.32) 100%), linear-gradient(0deg,#08090b 0%,transparent 40%), url(${current.backdrop})` }}>
        <div className="hero-content">
          <div className="eyebrow"><span className="dot"/> {current.kicker}</div>
          <h1>{current.title}</h1>
          <p>{current.text}</p>
          <div className="hero-actions"><a className="silver-btn large" href="#discover"><Play size={16} fill="currentColor"/> Explore films</a><a className="outline-btn large" href="#rooms"><Plus size={17}/> Create a room</a></div>
          <div className="slider-dots">{featured.map((item, index) => <button key={item.title} aria-label={`Show ${item.title}`} className={slide === index ? "active" : ""} onClick={() => setSlide(index)}/>)}</div>
        </div>
        <div className="hero-caption">A PRIVATE CINEMA EXPERIENCE</div>
      </section>

      <section className="search-wrap" id="discover">
        <div className="section-heading"><div><span className="eyebrow">THE ONYX COLLECTION</span><h2>Discover your next film</h2></div><span className="muted">Curated titles · English titles</span></div>
        <label className="searchbox"><Search size={19}/><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search by title, genre or year..." aria-label="Search films"/></label>
        <div className="film-grid">{filtered.map(movie => <article className="film-card" key={movie.title}>
          <div className="poster"><img src={movie.poster} alt={`${movie.title} official movie poster`} loading="lazy"/><span className="poster-rating"><Star size={12} fill="currentColor"/> {movie.rating}</span><span className="poster-overlay"><span>VIEW DETAILS</span></span></div>
          <div className="film-meta"><strong>{movie.title}</strong><span>{movie.year} <i>·</i> {movie.genre}</span></div>
        </article>)}</div>
        {filtered.length === 0 && <p className="empty">No films found. Try another title or genre.</p>}
      </section>

      <section className="genre-section" id="genres"><div className="section-heading"><div><span className="eyebrow">BROWSE BY MOOD</span><h2>Explore genres</h2></div></div><div className="genre-grid">
        <a className="genre-card crime" href="#discover" onClick={() => setQuery("Crime")}><Film/><b>Crime & Mystery</b><span>Explore titles <ChevronLeft size={14}/></span></a>
        <a className="genre-card sci" href="#discover" onClick={() => setQuery("Sci-Fi")}><Sparkles/><b>Science Fiction</b><span>Explore titles <ChevronLeft size={14}/></span></a>
        <a className="genre-card drama" href="#discover" onClick={() => setQuery("Drama")}><Clapperboard/><b>Drama</b><span>Explore titles <ChevronLeft size={14}/></span></a>
        <a className="genre-card action" href="#discover" onClick={() => setQuery("Action")}><Play/><b>Action & Adventure</b><span>Explore titles <ChevronLeft size={14}/></span></a>
      </div></section>

      <section className="watch-section" id="rooms"><div className="watch-icon"><Users size={26}/></div><div><span className="eyebrow">ONYX WATCH PARTY</span><h2>Movies are better together</h2><p>Private rooms, synchronized playback and live chat are planned features and are not active in this preview yet.</p></div><button className="silver-btn" onClick={() => alert("Watch Party is coming in a future release.")}>Coming soon</button></section>
      <footer><a className="brand footer-brand" href="#"><span>ONYX</span><small>MOVIE</small></a><p>A cinematic space for discovering films.</p><small>Movie metadata and poster images are provided by TMDB. This product uses the TMDB API but is not endorsed or certified by TMDB.</small><small>© 2026 ONYX MOVIE</small></footer>
    </main>
  );
}
