import { useEffect } from "react";

// 協会書籍(Amazon)。日英どちらのページからも使う
export const BOOK_URL = "https://www.amazon.co.jp/dp/4863857497";
// 発売日を過ぎると表示が「予約受付中」→「好評発売中」に自動で切り替わる
export const BOOK_RELEASED = new Date() >= new Date("2026-12-20T00:00:00+09:00");

// スクロール出現アニメーション(.reveal に .on を付ける)
export function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("on");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
