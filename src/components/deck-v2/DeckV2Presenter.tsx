import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Maximize, Minimize } from "lucide-react";
import SlideLayout from "@/components/slides/SlideLayout";
import { deckV2Slides } from "./slides";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";
import { v2 } from "./tokens";
import "./deck-v2.css";

const toneBg: Record<string, string> = {
  midnight: v2.midnight,
  paper: v2.paper,
};

const DeckV2Presenter = () => {
  const isMobile = useIsMobile();
  const [activeIndex, setActiveIndex] = useState(() => {
    const id = window.location.hash.replace("#", "");
    const idx = deckV2Slides.findIndex((slide) => slide.id === id);
    return idx >= 0 ? idx : 0;
  });
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(true);

  useEffect(() => {
    const id = deckV2Slides[activeIndex]?.id;
    if (!id) return;
    const next = `#${id}`;
    if (window.location.hash !== next) {
      window.history.replaceState(null, "", next);
    }
  }, [activeIndex]);

  useEffect(() => {
    if (isMobile) setSidebarCollapsed(true);
  }, [isMobile]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        setActiveIndex((prev) => Math.min(prev + 1, deckV2Slides.length - 1));
      }
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        setActiveIndex((prev) => Math.max(prev - 1, 0));
      }
      if (e.key === "f" || e.key === "F") {
        e.preventDefault();
        toggleFullscreen();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggleFullscreen]);

  const activeSlide = deckV2Slides[activeIndex];
  const chrome = v2.midnight;

  return (
    <div className="deck-v2-root h-screen w-screen overflow-hidden flex" style={{ background: chrome }}>
      {isMobile && !sidebarCollapsed && (
        <div className="fixed inset-0 z-30 bg-black/50" onClick={() => setSidebarCollapsed(true)} />
      )}

      <div
        className={cn(
          "flex flex-col border-r transition-all duration-300 overflow-hidden z-40",
          isMobile ? "fixed top-0 left-0 h-full" : "shrink-0",
          sidebarCollapsed ? "w-0" : "w-56",
        )}
        style={{ backgroundColor: chrome, borderColor: v2.lineOnDark }}
      >
        <div className="shrink-0 px-5 py-4 border-b" style={{ borderColor: v2.lineOnDark }}>
          <p className="text-[10px] uppercase tracking-[0.25em] text-white/45">Deck v2 · local</p>
          <h1 className="text-sm font-semibold text-white mt-1">Caribbean Airlines</h1>
        </div>
        <div className="flex-1 overflow-y-auto py-2">
          {deckV2Slides.map((slide, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => {
                  setActiveIndex(index);
                  if (isMobile) setSidebarCollapsed(true);
                }}
                className={cn(
                  "w-full text-left px-4 py-2 flex items-center justify-between gap-2 text-sm transition-colors",
                  isActive ? "bg-white/10 text-white" : "text-white/65 hover:text-white hover:bg-white/5",
                )}
              >
                <span className="truncate">{slide.nav}</span>
                <span className="text-[10px] tabular-nums opacity-50">{index + 1}</span>
              </button>
            );
          })}
        </div>
        <div className="shrink-0 px-4 py-3 border-t flex items-center justify-between" style={{ borderColor: v2.lineOnDark }}>
          <span className="text-[10px] text-white/45 tabular-nums">
            {activeIndex + 1} / {deckV2Slides.length}
          </span>
          <button
            type="button"
            onClick={toggleFullscreen}
            className="p-1.5 text-white/50 hover:text-white"
            title="Fullscreen (F)"
          >
            {isFullscreen ? <Minimize size={14} /> : <Maximize size={14} />}
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col min-w-0 relative">
        <button
          type="button"
          onClick={() => setSidebarCollapsed((v) => !v)}
          className="absolute left-3 top-3 z-20 p-2 rounded border text-white/80 hover:text-white transition-colors"
          style={{ background: chrome, borderColor: v2.lineOnDark }}
          title={sidebarCollapsed ? "Show menu" : "Hide menu"}
        >
          {sidebarCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>

        <div
          className="flex-1 relative overflow-hidden"
          style={{ background: toneBg[activeSlide.tone] }}
          onTouchStart={(e) => {
            const touch = e.touches[0];
            (e.currentTarget as HTMLElement & { _touchStartX?: number })._touchStartX = touch.clientX;
          }}
          onTouchEnd={(e) => {
            const el = e.currentTarget as HTMLElement & { _touchStartX?: number };
            const startX = el._touchStartX;
            if (startX == null) return;
            const diff = e.changedTouches[0].clientX - startX;
            if (Math.abs(diff) > 50) {
              if (diff < 0) setActiveIndex((prev) => Math.min(prev + 1, deckV2Slides.length - 1));
              else setActiveIndex((prev) => Math.max(prev - 1, 0));
            }
          }}
        >
          <SlideLayout key={activeIndex}>{activeSlide.content}</SlideLayout>
        </div>

        <div
          className="shrink-0 h-10 flex items-center justify-center gap-4 relative border-t"
          style={{ background: chrome, borderColor: v2.lineOnDark }}
        >
          <div
            className="absolute left-0 top-0 h-[3px]"
            style={{ width: `${((activeIndex + 1) / deckV2Slides.length) * 100}%`, background: v2.coral }}
          />
          <button
            type="button"
            onClick={() => setActiveIndex((prev) => Math.max(prev - 1, 0))}
            disabled={activeIndex === 0}
            className="p-1 text-white/40 hover:text-white disabled:opacity-20"
          >
            <ChevronLeft size={18} />
          </button>
          <span className="text-xs text-white/45 tabular-nums min-w-[52px] text-center">
            {activeIndex + 1} / {deckV2Slides.length}
          </span>
          <button
            type="button"
            onClick={() => setActiveIndex((prev) => Math.min(prev + 1, deckV2Slides.length - 1))}
            disabled={activeIndex === deckV2Slides.length - 1}
            className="p-1 text-white/40 hover:text-white disabled:opacity-20"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeckV2Presenter;