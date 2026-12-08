"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";

type Item = { id: string; title: string; url: string };

export default function LinkList({ links }: { links: Item[] }) {
  // 데이터를 받기 전에는 빈 객체 -> 모든 카드가 0회로 표시
  const [counts, setCounts] = useState<Record<string, number>>({});

  // 페이지가 열릴 때 모든 링크의 클릭 수를 한 번에 가져옴
  useEffect(() => {
    let cancelled = false;
    fetch("/api/clicks")
      .then((res) => (res.ok ? res.json() : {}))
      .then((data: Record<string, number>) => {
        // 응답 도착 전에 이미 클릭한 분량이 사라지지 않도록 큰 값을 유지
        if (!cancelled)
          setCounts((prev) => {
            const next = { ...data };
            for (const [id, n] of Object.entries(prev)) next[id] = Math.max(next[id] ?? 0, n);
            return next;
          });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const handleClick = (id: string) => {
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    // 링크는 새 탭에서 열리므로 요청이 중단되지 않지만, keepalive로 한 번 더 안전하게
    fetch(`/api/clicks/${id}`, { method: "POST", keepalive: true }).catch(() => {});
  };

  return (
    <>
      {links.map((link) => (
        <LinkCard
          key={link.id}
          title={link.title}
          url={link.url}
          count={counts[link.id] ?? 0}
          onClick={() => handleClick(link.id)}
        />
      ))}
    </>
  );
}
