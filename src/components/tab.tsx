import React, { useEffect, useRef, useState } from "react";
import { Box, Typography } from "@mui/material";

type StatItem = {
  value: number;
  label: string;
  icon: React.ReactNode;
};

type StatsBarProps = {
  items: StatItem[];
  durationMs?: number;
  circleColor?: string;
  scrollSpeed?: number;
};

export default function StatsBar({
  items,
  durationMs = 1500,
  circleColor = "#0118D8",
  scrollSpeed = 100,
}: StatsBarProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [counts, setCounts] = useState<number[]>(() => items.map(() => 0));

  // detect when visible
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  // count animation
  useEffect(() => {
    if (!visible) return;

    const start = performance.now();
    const from = items.map(() => 0);
    const to = items.map((it) => it.value);

    let rafId = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = easeOutCubic(t);
      const next = to.map((target, i) =>
        Math.floor(from[i] + (target - from[i]) * eased)
      );
      setCounts(next);
      if (t < 1) rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [visible, items, durationMs]);

  return (
    <Box
      ref={containerRef}
      sx={{
        width: "100%",
        py: 3,
        bgcolor: "white",
        boxShadow: 2,
        overflow: "hidden", // إخفاء العناصر الخارجة
        position: "relative",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          gap: 6,
          px: 3,
          whiteSpace: "nowrap",
          animation: `scrollLeft ${items.length * (200 / scrollSpeed)}s linear infinite`,
        }}
      >
        {items.concat(items).map((it, idx) => (
          <Box
            key={idx}
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: 2,
              flexShrink: 0,
            }}
          >
            {/* Circle with icon */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "50%",
                width: 70,
                height: 70,
                bgcolor: circleColor,
                color: "white",
                fontSize: 28,
              }}
            >
              {it.icon}
            </Box>

            {/* Number + Label */}
            <Box>
              <Typography
                variant="h5"
                sx={{ fontWeight: "bold", color: "#0118D8" }}
              >
                {counts[idx % items.length]} %
              </Typography>
              <Typography variant="body2" sx={{ color: "gray" }}>
                {it.label}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>

      {/* CSS animation */}
      <style>{`
        @keyframes scrollLeft {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </Box>
  );
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}
