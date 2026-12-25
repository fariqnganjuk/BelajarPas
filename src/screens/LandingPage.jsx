import React, { useEffect, useRef } from 'react';
import './LandingPage.css';

const NAV = [['masalah', 'Masalah'], ['manfaat', 'Manfaat'], ['cara', 'Cara kerja']];

const SIGNALS = [
  { key: 'v', title: 'Visual', text: 'Terbantu gambar, diagram, dan peta pikiran.' },
  { key: 'a', title: 'Auditori', text: 'Terbantu penjelasan lisan dan diskusi.' },
  { key: 'k', title: 'Kinestetik', text: 'Terbantu praktik dan gerak langsung.' },
];

function SignalArt({ type }) {
  return (
    <svg className={type === 'v' ? 'node' : undefined} viewBox="0 0 200 80" aria-hidden="true">
      {type === 'v' && (
        <>
          <path d="M40 40L100 15 160 55M100 15V65" />
          <circle cx="40" cy="40" r="7" /><circle cx="100" cy="15" r="7" />
          <circle cx="160" cy="55" r="7" /><circle cx="100" cy="65" r="7" />
        </>
      )}
      {type === 'a' && <path className="wave" d="M0 40Q15 5 30 40T60 40T90 40Q105 0 120 40T150 40T180 40T210 40" />}
      {type === 'k' && <path className="path" d="M10 70C60 70 40 10 100 20S140 80 190 15" />}
    </svg>
  );
}

export function LandingPage({ onStart }) {
  const root = useRef(null);
  const frame = useRef(0);
  const seen = useRef(new Set()); // bagian yang efeknya sudah diputar

  const isCalm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    const el = root.current;
    const all = (s) => el.querySelectorAll(s);

    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      el.querySelector('#bar').style.transform = `scaleX(${h > 0 ? window.scrollY / h : 0})`;
      if (!isCalm() && window.innerWidth > 900) {
        all('[data-p]').forEach((t) => {
          t.style.translate = `0 ${Math.min(window.scrollY, 500) * t.dataset.p}px`;
        });
      }
    };

    const reveal = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add('on')),
      { threshold: 0.5 }
    );
    all('.rv, ol li').forEach((t) => reveal.observe(t));

    const spy = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) {
          all('nav a').forEach((a) => a.classList.toggle('now', a.hash === `#${e.target.id}`));
        }
      }),
      { rootMargin: '-35% 0px -55% 0px' }
    );
    all('main section').forEach((s) => spy.observe(s));

    // efek otomatis saat bagian masuk layar (scroll manual maupun klik menu)
    const trigger = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (!e.isIntersecting) seen.current.delete(e.target);
        else if (!seen.current.has(e.target)) {
          seen.current.add(e.target);
          play(e.target);
        }
      }),
      { rootMargin: '0px 0px -25% 0px' }
    );
    all('main section:not(.hero)').forEach((s) => trigger.observe(s));

    // ruang untuk header fixed, mengikuti tinggi aslinya
    const header = el.querySelector('header');
    const size = new ResizeObserver(() => el.style.setProperty('--head', `${header.offsetHeight}px`));
    size.observe(header);

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame.current);
      reveal.disconnect();
      spy.disconnect();
      trigger.disconnect();
      size.disconnect();
      seen.current.clear();
      all('.beam').forEach((b) => b.remove());
    };
  }, []);

  const glide = (to) => {
    cancelAnimationFrame(frame.current);
    const from = window.scrollY;
    const start = performance.now();
    const step = (now) => {
      const p = Math.max(0, Math.min((now - start) / 900, 1));
      const e = p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2;
      window.scrollTo(0, from + (to - from) * e);
      if (p < 1) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  };

  const beams = () => {
    ['--v', '--a', '--k'].forEach((color, i) => {
      const b = document.createElement('div');
      b.className = 'beam';
      b.style.top = `${35 + i * 12}%`;
      b.style.background = `linear-gradient(90deg, transparent, var(${color}))`;
      root.current.append(b);
      b.animate([{ translate: '-100% 0' }, { translate: '100% 0' }], {
        duration: 700, delay: i * 90, easing: 'ease-in-out',
      }).onfinish = () => b.remove();
    });
  };

  const animate = (items, keyframes, gap) => {
    items.forEach((item, i) =>
      item.animate(keyframes, {
        duration: 800, delay: 100 + i * gap, easing: 'cubic-bezier(.2,.9,.3,1.25)', fill: 'backwards',
      })
    );
  };

  const play = (sec) => {
    const q = (s) => [...sec.querySelectorAll(s)];
    const title = sec.querySelector('h2');
    if (!title) return;
    title.classList.remove('lit');
    void title.offsetWidth; // ulang animasi garis judul
    title.classList.add('lit');
    if (isCalm()) return;
    if (sec.id === 'masalah') {
      animate(q('.note'), [{ opacity: 0, translate: '0 -90px', rotate: '14deg' }, { opacity: 1, translate: '0 0', rotate: '0deg' }], 180);
    }
    if (sec.id === 'manfaat') {
      animate(q('.box'), [{ opacity: 0, scale: '.7', rotate: '-6deg' }, { opacity: 1, scale: '1', rotate: '0deg' }], 130);
    }
    if (sec.classList.contains('stack')) {
      animate(q('.box'), [{ opacity: 0, translate: '80px 0' }, { opacity: 1, translate: '0 0' }], 180);
    }
    if (sec.classList.contains('end')) {
      animate(q('svg, h2, p, .btn'), [{ opacity: 0, translate: '0 40px' }, { opacity: 1, translate: '0 0' }], 120);
    }
    if (sec.id === 'cara') {
      animate(q('li'), [{ opacity: 0, translate: '-70px 0' }, { opacity: 1, translate: '0 0' }], 280);
    }
  };

  const goTo = (e, id) => {
    e.preventDefault();
    const sec = root.current.querySelector(`#${id}`);
    const header = root.current.querySelector('header').offsetHeight;
    const y = sec.getBoundingClientRect().top + window.scrollY - header;
    if (isCalm()) {
      window.scrollTo(0, y);
    } else {
      beams();
      glide(y);
    }
    if (seen.current.has(sec)) play(sec); // ulang jika sudah terlihat
  };

  const start = (e) => {
    e.preventDefault();
    onStart();
  };

  return (
    <div className="landing-html-container js" ref={root}>
      <header>
        <div>
          <span className="logo">BelajarPas<i>.</i></span>
          <nav>
            {NAV.map(([id, label]) => (
              <a key={id} href={`#${id}`} onClick={(e) => goTo(e, id)}>{label}</a>
            ))}
          </nav>
          <a className="btn" href="#kuis" onClick={start}>Mulai Kuis</a>
        </div>
        <div id="bar" style={{ height: 4, padding: 0, maxWidth: 'none' }} />
      </header>

      <main>
        <section className="hero">
          <div className="tile main">
            <p>Kuis gaya belajar untuk pelajar dan mahasiswa</p>
            <h1>Kenali Cara Belajarmu</h1>
            <p>Temukan cara memahami materi dengan lebih nyaman lewat 8 pertanyaan sederhana.</p>
            <fieldset className="demo">
              <legend>Contoh pertanyaan</legend>
              <div className="seg" aria-hidden="true">
                {Array.from({ length: 8 }, (_, i) => <i key={i} />)}
              </div>
              <h3>Besok ujian. Apa yang pertama kamu lakukan?</h3>
              <label><input type="radio" name="c" />Membuat peta konsep materi</label>
              <label><input type="radio" name="c" />Menjelaskan materi dengan suara</label>
              <label><input type="radio" name="c" />Langsung mencoba soal latihan</label>
            </fieldset>
            <div className="act">
              <a className="btn" href="#kuis" onClick={start}>Mulai Kuis Gratis</a>
              <a className="ghost" href="#cara" onClick={(e) => goTo(e, 'cara')}>Lihat cara kerja</a>
            </div>
          </div>
          <div className="tile wide" data-p="-.08">
            <div>
              <h3>Tiga Sinyal</h3>
              <p>Visual, Auditori, Kinestetik.</p>
            </div>
            <div className="trio">
              {SIGNALS.map((s) => (
                <div key={s.key} className={`sig ${s.key}`}><SignalArt type={s.key} /></div>
              ))}
            </div>
          </div>
          <div className="tile" data-p="-.04">
            <b>8</b>
            <h3>Pertanyaan singkat</h3>
            <p>Dari situasi belajar sehari-hari.</p>
          </div>
          <div className="tile" data-p="-.06">
            <b>4</b>
            <h3>Tips siap coba</h3>
            <p>Bisa kamu praktikkan minggu ini.</p>
          </div>
        </section>

        <section id="masalah">
          <h2>Sudah belajar lama, tapi belum nyantol?</h2>
          <div className="grid rv">
            <p className="note" style={{ '--r': '-5deg' }}>Sudah dibaca berkali-kali, tetap sulit paham.</p>
            <p className="note" style={{ '--r': '4deg' }}>Belum ketemu metode belajar yang terasa cocok.</p>
            <p className="note" style={{ '--r': '-3deg' }}>Bingung cara mengulang materi sebelum ujian.</p>
          </div>
        </section>

        <section id="manfaat">
          <h2>Apa yang kamu dapat?</h2>
          <div className="grid bento">
            <div className="box rv"><h3>Kenali kecenderunganmu</h3><p>Lihat cara yang cenderung kamu pilih saat menerima informasi.</p></div>
            <div className="box rv"><h3>Gambaran preferensi</h3><p>Skor Visual, Auditori, dan Kinestetik.</p></div>
            <div className="box rv"><h3>Tips siap coba</h3><p>Langkah kecil untuk minggu ini.</p></div>
            <div className="box rv"><h3>Bahan refleksi</h3><p>Titik awal untuk mencoba berbagai metode belajar.</p></div>
          </div>
        </section>

        <section className="stack">
          <h2>Tiga sinyal, tidak ada yang paling unggul</h2>
          {SIGNALS.map((s) => (
            <div key={s.key} className={`box ${s.key}`}>
              <div><h3>{s.title}</h3><p>{s.text}</p></div>
              <div className="sig"><SignalArt type={s.key} /></div>
            </div>
          ))}
        </section>

        <section id="cara">
          <h2>Cara kerja</h2>
          <ol>
            <li data-n="1">Jawab 8 pertanyaan</li>
            <li data-n="2">Isi nama dan email</li>
            <li data-n="3">Lihat hasil dan tips belajar</li>
          </ol>
        </section>

        <section className="end">
          <svg viewBox="0 0 600 120" preserveAspectRatio="none" aria-hidden="true">
            <path style={{ stroke: 'var(--v)' }} d="M60 0C60 70 300 50 300 120" />
            <path style={{ stroke: 'var(--a)' }} d="M300 0V120" />
            <path style={{ stroke: 'var(--k)' }} d="M540 0C540 70 300 50 300 120" />
          </svg>
          <h2>Siap Mengenali Cara Belajarmu?</h2>
          <p>Luangkan beberapa menit untuk mengenali preferensi belajarmu.</p>
          <a className="btn" href="#kuis" onClick={start}>Mulai Kuis Sekarang</a>
        </section>
      </main>

      <footer>
        <b>BelajarPas</b>
        <p>Kuis singkat untuk mengenali preferensi belajar. Hasilnya gambaran preferensi, bukan diagnosis.</p>
        <p>© 2026 BelajarPas</p>
      </footer>
    </div>
  );
}