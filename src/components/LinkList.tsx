"use client";

import { useEffect, useState } from "react";
import type { LinkItem } from "@/data/profile";
import LinkCard from "./LinkCard";

export default function LinkList({ links }: { links: LinkItem[] }) {
  // 받기 전에는 빈 객체 → 각 카드는 0회로 표시된다
  const [counts, setCounts] = useState<Record<string, number>>({});

  // 페이지가 열릴 때 모든 링크의 클릭 수를 한 번에 가져온다
  useEffect(() => {
    let ignore = false;
    fetch("/api/clicks", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data: { counts: Record<string, number> }) => {
        // 받는 사이에 누른 클릭(+1)이 덮어써지지 않도록 큰 값을 남긴다
        if (!ignore) {
          setCounts((prev) => {
            const next = { ...data.counts };
            for (const [id, n] of Object.entries(prev)) next[id] = Math.max(next[id] ?? 0, n);
            return next;
          });
        }
      })
      .catch((err) => console.error("클릭 수를 불러오지 못했습니다:", err));
    return () => {
      ignore = true;
    };
  }, []);

  function handleClick(id: string) {
    // 화면에는 바로 +1 반영
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    // keepalive: 링크로 이동하며 페이지가 바뀌어도 요청이 끝까지 전송된다
    fetch("/api/clicks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
      keepalive: true,
    })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`))))
      .then((data: { id: string; count: number }) => {
        // 서버(DB)에 저장된 실제 값으로 맞춘다
        setCounts((prev) => ({ ...prev, [id]: data.count }));
      })
      .catch((err) => {
        // 저장에 실패했으면 화면에 미리 올린 +1을 되돌린다
        setCounts((prev) => ({ ...prev, [id]: Math.max((prev[id] ?? 1) - 1, 0) }));
        console.error("클릭 수를 저장하지 못했습니다:", err);
      });
  }

  return (
    <ul className="flex w-full flex-col gap-4 sm:gap-5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard link={link} count={counts[link.id] ?? 0} onClick={() => handleClick(link.id)} />
        </li>
      ))}
    </ul>
  );
}
