"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface ProjectCardProps {
  title: string;
  description: string;
  slug: string;
  thumbnail?: string;
  mobileThumbnail?: string;
  video?: string;
  tags?: string[];
  index?: number;
  ready?: boolean;
  tilt?: boolean;
  locked?: boolean;
}

const MAX_TILT = 7; // degrees

export function ProjectCard({
  title,
  description,
  slug,
  thumbnail,
  mobileThumbnail,
  video,
  tags,
  index = 0,
  ready = true,
  tilt = false,
  locked = false,
}: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);
  const [rot, setRot] = useState({ rx: 0, ry: 0 });
  const [thumbLoaded, setThumbLoaded] = useState(false);

  // --- One-by-one reveal on scroll ---
  const rootRef = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (!ready) return;
    const el = rootRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ready]);

  function handleMouseMove(e: React.MouseEvent) {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setPos({ x, y });
    if (tilt) {
      const px = x / rect.width - 0.5; // -0.5 .. 0.5
      const py = y / rect.height - 0.5;
      setRot({ rx: -py * MAX_TILT * 2, ry: px * MAX_TILT * 2 });
    }
  }

  function handleMouseEnter() {
    setVisible(true);
  }

  function handleMouseLeave() {
    setVisible(false);
    setRot({ rx: 0, ry: 0 });
  }

  const rootClassName = `group flex flex-col gap-2.5 transition-all duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[opacity,transform] ${
    revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
  } ${locked ? "cursor-not-allowed" : ""}`;
  const rootStyle = {
    transitionDelay: revealed ? `${(index % 4) * 100}ms` : "0ms",
  } as const;

  const inner = (
    <>
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={`relative bg-bg-white h-[290px] md:h-[300px] w-full rounded-lg overflow-hidden ${
          tilt ? "transition-transform duration-200 ease-out will-change-transform" : ""
        }`}
        style={
          tilt
            ? {
                transform: `perspective(900px) rotateX(${rot.rx}deg) rotateY(${rot.ry}deg)`,
                transformStyle: "preserve-3d",
              }
            : undefined
        }
      >
        {video && (
          <video
            src={video}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="w-full h-full object-cover"
          />
        )}
        {thumbnail && !video && (
          <>
            {!thumbLoaded && (
              <div className="absolute inset-0 animate-pulse bg-stroke-soft/50" />
            )}
            {mobileThumbnail && (
              <Image
                src={mobileThumbnail}
                alt={title}
                width={1050}
                height={810}
                quality={82}
                sizes="100vw"
                onLoad={() => setThumbLoaded(true)}
                className={`w-full h-full object-cover scale-[1.02] md:hidden transition-opacity duration-500 ${
                  thumbLoaded ? "opacity-100" : "opacity-0"
                }`}
              />
            )}
            <Image
              src={thumbnail}
              alt={title}
              width={800}
              height={600}
              quality={82}
              sizes="(max-width: 767px) 100vw, 360px"
              onLoad={() => setThumbLoaded(true)}
              className={`w-full h-full object-cover ease-out transition-[opacity,transform] duration-500 ${
                thumbLoaded ? "opacity-100" : "opacity-0"
              } ${mobileThumbnail ? "hidden md:block" : ""} ${
                tilt ? (visible ? "scale-[1.06]" : "scale-[1.02]") : "scale-[1.02]"
              }`}
            />
          </>
        )}
        {!locked && (
          <span
            className="pointer-events-none absolute whitespace-nowrap text-xs font-normal tracking-[0.01em] text-text-strong bg-bg-white rounded-md px-1.5 py-0.5 transition-opacity duration-200 -translate-x-1/2 -translate-y-1/2 hidden md:block"
            style={{
              left: pos.x,
              top: pos.y,
              opacity: visible ? 1 : 0,
            }}
          >
            View project
          </span>
        )}

        {locked && (
          <>
            {/* Frosted-glass overlay on hover */}
            <div
              className="pointer-events-none absolute inset-0 bg-black/15 backdrop-blur-[3px] transition-opacity duration-300 ease-out"
              style={{ opacity: visible ? 1 : 0 }}
            />
            {/* Locked pill — same size/style as the "View project" pill */}
            <span
              className="pointer-events-none absolute z-10 flex items-center gap-1 whitespace-nowrap text-xs font-normal tracking-[0.01em] text-text-strong bg-bg-white rounded-md px-1.5 py-0.5 transition-opacity duration-200 -translate-x-1/2 -translate-y-1/2 hidden md:flex"
              style={{
                left: pos.x,
                top: pos.y,
                opacity: visible ? 1 : 0,
              }}
            >
              <LockIcon />
              Locked Project
            </span>
          </>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-1.5 text-sm font-normal text-text-soft">
          <span>{title}</span>
          {tags?.map((tag, i) => (
            <span key={i} className="flex items-center gap-1.5">
              <span className="w-1 h-1 rounded-full bg-text-soft inline-block" />
              <span>{tag}</span>
            </span>
          ))}
        </div>
        <p className="text-sm md:text-base font-normal text-black leading-snug">{description}</p>
      </div>
    </>
  );

  if (locked) {
    return (
      <div
        ref={rootRef as React.RefObject<HTMLDivElement>}
        className={rootClassName}
        style={rootStyle}
        aria-disabled="true"
      >
        {inner}
      </div>
    );
  }

  return (
    <Link
      ref={rootRef as React.RefObject<HTMLAnchorElement>}
      href={`/work/${slug}`}
      className={rootClassName}
      style={rootStyle}
    >
      {inner}
    </Link>
  );
}

function LockIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a5 5 0 0 0-5 5v3H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1V7a5 5 0 0 0-5-5zm3 8H9V7a3 3 0 0 1 6 0v3z" />
    </svg>
  );
}
