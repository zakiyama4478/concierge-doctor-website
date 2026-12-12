import React from "react";
import { createRoot } from "react-dom/client";
import { BOOK_URL, BOOK_RELEASED, useReveal } from "./shared.js";

// 英語版:海外向けの紹介ページ。入会は日本の医師免許保有者に限るため、申込導線は置かない
export default function AppEn() {
  useReveal();

  return (
    <>
      {/* ============ Header ============ */}
      <header>
        <div className="header-in">
          <a className="logo" href="#top">
            Japan Concierge Doctor Association
            <small lang="ja">日本コンシェルジュドクター協会</small>
          </a>
          <nav aria-label="Main navigation">
            <ul>
              <li><a href="#about">Concierge Medicine</a></li>
              <li><a href="#mission">Our Mission</a></li>
              <li><a href="#book">The Book</a></li>
              <li><a href="#principles">Principles</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
          </nav>
          <a className="header-cta" href="/" hrefLang="ja" lang="ja">
            日本語
          </a>
        </div>
      </header>

      <main id="top">
        {/* ============ New book band ============ */}
        <aside className="book-band" aria-label="New book">
          <div className="book-band-in">
            <a className="book-cover" href="#book">
              <img
                src="/book-cover.jpg"
                width="240"
                height="352"
                alt="Cover of the book Concierge Medicine: A New Choice for Better Healthcare"
              />
            </a>
            <span className="book-tag">New Book</span>
            <p className="book-text">
              <span className="book-title">Concierge Medicine: A New Choice for Better Healthcare</span>
              <span className="book-date">
                {BOOK_RELEASED ? "Now available" : "Out December 20, 2026 · Pre-order now"}
                <span className="book-lang"> (Japanese-language edition)</span>
              </span>
            </p>
            <a className="book-btn" href={BOOK_URL} target="_blank" rel="noopener">
              {BOOK_RELEASED ? "Buy on Amazon Japan" : "Pre-order on Amazon Japan"} →
            </a>
          </div>
        </aside>

        {/* ============ 1. Hero ============ */}
        <div className="hero">
          <div className="wrap">
            <p className="hero-eyebrow">A professional network for physicians in Japan</p>
            <h1>
              A new path toward the <em>medicine we aspire to.</em>
            </h1>
            <p>
              Some of what patients hope for cannot be met within the limits of insurance-based care alone. The Japan Concierge Doctor Association brings together physicians who practice and study concierge medicine, so that they can connect and learn from one another.
            </p>
            <div className="hero-cta-row">
              <a className="btn btn-primary" href="#book">About our new book</a>
              <a className="btn btn-ghost" href="#about">What is concierge medicine?</a>
            </div>
          </div>
        </div>

        {/* ============ 2. About ============ */}
        <section className="about" id="about">
          <div className="wrap">
            <span className="sec-label reveal">About Concierge Medicine</span>
            <h2 className="reveal">What is concierge medicine?</h2>
            <p className="lead reveal">
              The term may be unfamiliar, but the idea behind it lies at the very origin of medicine.
            </p>
            <blockquote className="def-quote reveal">
              Concierge medicine is a model of care in which one physician takes the time to truly engage with each patient, and supports them continuously through the course of their life.
            </blockquote>
            <div className="cards">
              <div className="card reveal">
                <span className="num">01</span>
                <h3>Taking time to listen</h3>
                <p>Physicians learn about each patient's circumstances and values, beyond what a short consultation allows, and consider together the options that suit them.</p>
              </div>
              <div className="card reveal">
                <span className="num">02</span>
                <h3>Continuity of care</h3>
                <p>Not only treating illness once symptoms appear, but supporting patients from prevention through recovery, as a long-term partner in their health.</p>
              </div>
              <div className="card reveal">
                <span className="num">03</span>
                <h3>Complementing the public system</h3>
                <p>Concierge medicine does not reject insurance-based care. It respects Japan's public health system and fills gaps that the system finds difficult to reach.</p>
              </div>
            </div>
            <p className="about-note reveal">
              In Japan, concierge medicine is generally offered outside the public health insurance system (as self-paid care). Services and fees vary between medical institutions, and the Association does not guarantee the outcome of any specific treatment.
            </p>
          </div>
        </section>

        {/* ============ 3. Why ============ */}
        <section className="problem">
          <div className="wrap">
            <span className="sec-label reveal">Why We Exist</span>
            <h2 className="reveal">Why this association, and why now</h2>
            <p className="lead reveal">
              Japan's universal health insurance is a system to be proud of. Yet, as with any system, it has structural limits, and we have felt them every day in clinical practice.
            </p>
            <div className="problem-grid">
              <div className="problem-item reveal">
                <h3>The "three-minute consultation"</h3>
                <p>The structure of outpatient care leaves little time for each patient. Many physicians feel there is more they want to ask, and more they want to explain.</p>
              </div>
              <div className="problem-item reveal">
                <h3>Needs beyond the system</h3>
                <p>Investment in prevention, guidance through second opinions, planning for life during treatment: some of patients' most pressing wishes are hard to meet within insurance-based care.</p>
              </div>
              <div className="problem-item reveal">
                <h3>Practitioners working alone</h3>
                <p>Few physicians in Japan practice concierge medicine, and they have few peers to learn from and few standards to refer to. Each has had to find their own way.</p>
              </div>
            </div>
            <p className="problem-close reveal">
              From individual trial and error to shared knowledge.
              <br />
              From personal endeavor to a recognized choice in medicine.
            </p>
          </div>
        </section>

        {/* ============ 4. Mission ============ */}
        <section className="value" id="mission">
          <div className="wrap">
            <span className="sec-label reveal">Our Mission</span>
            <h2 className="reveal">What the Association does</h2>
            <p className="lead reveal">
              Together with our members, we are building the community, knowledge and standards that the practice of concierge medicine in Japan requires.
            </p>

            <div className="pillar reveal">
              <div className="pillar-head">
                <div className="kanji">Connect</div>
                <span className="en">NETWORK</span>
              </div>
              <div className="pillar-body">
                <h3>A network of practitioners</h3>
                <p>A place where physicians who share the same aims can meet and talk openly about the challenges and ideas of daily practice, through an online community and regular case conferences.</p>
              </div>
            </div>

            <div className="pillar reveal">
              <div className="pillar-head">
                <div className="kanji">Learn</div>
                <span className="en">KNOWLEDGE</span>
              </div>
              <div className="pillar-body">
                <h3>Sharing practical knowledge</h3>
                <p>From establishing a practice to day-to-day operations, the experience of pioneers is organized and shared, including legal and ethical considerations and research into cases in Japan and abroad.</p>
              </div>
            </div>

            <div className="pillar reveal">
              <div className="pillar-head">
                <div className="kanji">Shape</div>
                <span className="en">STANDARDS</span>
              </div>
              <div className="pillar-body">
                <h3>Standards and certification</h3>
                <p>So that concierge medicine can become a choice patients trust, we are developing guidelines on quality and ethics, with a view to operating a certification system in the future.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ============ 5. Book ============ */}
        <section className="flow" id="book">
          <div className="wrap">
            <span className="sec-label reveal">Publication</span>
            <h2 className="reveal">Our new book</h2>
            <div className="book-feature reveal">
              <a className="book-feature-cover" href={BOOK_URL} target="_blank" rel="noopener">
                <img
                  src="/book-cover.jpg"
                  width="240"
                  height="352"
                  alt="Cover of the book Concierge Medicine: A New Choice for Better Healthcare"
                />
              </a>
              <div className="book-feature-body">
                <p className="book-feature-ja" lang="ja">
                  <span className="nb">理想の医療につながる新しい選択肢、</span>
                  <span className="nb">コンシェルジュ医療</span>
                </p>
                <h3>Concierge Medicine: A New Choice for Better Healthcare</h3>
                <p className="book-feature-note">
                  This book is published in Japanese only. No English edition is currently available.
                </p>
                <p className="book-feature-desc">
                  Physicians who practice concierge medicine explain, in accessible terms, the membership-based model of care that has spread in the United States, and its potential in Japan as a new option that complements insurance-based care. The book includes a dialogue among physicians and a collection of real cases from a pioneering practitioner.
                </p>
                <dl className="book-meta">
                  <dt>Authors</dt>
                  <dd>Personal Doctor J (obstetrician and gynecologist), Shintaro Nakamura (physician and attorney), Ryuichi Yamazaki (psychiatrist)</dd>
                  <dt>Publisher</dt>
                  <dd>Shoshi Kankanbou (Japan)</dd>
                  <dt>Release</dt>
                  <dd>December 20, 2026</dd>
                  <dt>Details</dt>
                  <dd>Japanese, paperback, 208 pages, <span style={{ whiteSpace: "nowrap" }}>ISBN 978-4-86385-749-0</span></dd>
                </dl>
                <a className="btn btn-primary" href={BOOK_URL} target="_blank" rel="noopener">
                  {BOOK_RELEASED ? "Buy on Amazon Japan" : "Pre-order on Amazon Japan"}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ============ 6. Principles ============ */}
        <section id="principles">
          <div className="wrap">
            <span className="sec-label reveal">Our Principles</span>
            <h2 className="reveal">What we hold to</h2>
            <p className="lead reveal">
              Concierge medicine is a form of care on which society has yet to reach consensus. That is why the Association begins by holding itself to strict standards.
            </p>
            <div className="trust-block reveal">
              <ul className="principles">
                <li className="reveal">
                  <span className="no">I</span>
                  <div>
                    <strong>The patient's interest always comes first</strong>
                    <p>Before it is a business model for physicians, concierge medicine must be an option for patients. Every standard we set follows from this principle.</p>
                  </div>
                </li>
                <li className="reveal">
                  <span className="no">II</span>
                  <div>
                    <strong>Respect for the public health system</strong>
                    <p>The Association does not accept disparaging insurance-based care in order to steer patients toward self-paid care. Concierge medicine complements the public system; it does not replace it.</p>
                  </div>
                </li>
                <li className="reveal">
                  <span className="no">III</span>
                  <div>
                    <strong>Honest words, not exaggeration</strong>
                    <p>Guarantees of outcomes, claims of superiority over other providers, and testimonials used as inducements are avoided in members' communications as a voluntary standard, in line with Japan's guidelines on medical advertising.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ============ 7. FAQ ============ */}
        <section className="faq" id="faq">
          <div className="wrap">
            <span className="sec-label reveal">FAQ</span>
            <h2 className="reveal">Frequently asked questions</h2>
            <details className="reveal">
              <summary>Who can join the Association?</summary>
              <p className="ans">Membership is open to physicians who hold a medical license in Japan. This English page is provided for information only, and the Association does not accept membership applications through it.</p>
            </details>
            <details className="reveal">
              <summary>Can the Association refer me to a concierge doctor?</summary>
              <p className="ans">No. The Association does not refer patients to specific medical institutions or arrange medical care. In the future, we aim to provide reliable information to the public through our certification system.</p>
            </details>
            <details className="reveal">
              <summary>Is the book available in English?</summary>
              <p className="ans">No. The book is published in Japanese only, and no English edition is currently available.</p>
            </details>
            <details className="reveal">
              <summary>Is the Association a medical provider?</summary>
              <p className="ans">No. The Association is a network of physicians. It does not provide medical care itself, and nothing on this page is intended as medical advice.</p>
            </details>
          </div>
        </section>
      </main>

      {/* ============ Footer ============ */}
      <footer>
        <div className="wrap">
          <div className="foot-logo">Japan Concierge Doctor Association</div>
          <p lang="ja">日本コンシェルジュドクター協会</p>
          <p style={{ marginTop: "14px" }}>
            <a href="/" hrefLang="ja" lang="ja" style={{ color: "rgba(255,255,255,.8)" }}>
              日本語サイト
            </a>
            <span style={{ margin: "0 .8em", opacity: 0.4 }}>|</span>
            <a href="/privacy.html" style={{ color: "rgba(255,255,255,.8)" }}>
              Privacy Policy (Japanese)
            </a>
          </p>
          <div className="disclaimer">
            Disclaimer: This page introduces the activities of the Japan Concierge Doctor Association. It is not intended to encourage visits to any specific medical institution or to promote any specific treatment. The content and fees of concierge medicine vary between the institutions that provide it. The Association does not guarantee the outcome of any treatment; when choosing a medical institution, please confirm the details directly with that institution.
          </div>
          <p className="copyright">© 2026 Japan Concierge Doctor Association. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<AppEn />);
