import { useEffect, useRef, useState } from 'react';
import { AVATAR_DIRECTIONS, avatar } from '../data/portfolio';

const DIRECTION_LABELS = {
  center: 'CENTER',
  up: 'NORTH',
  'up-right': 'NE',
  right: 'EAST',
  'down-right': 'SE',
  down: 'SOUTH',
  'down-left': 'SW',
  left: 'WEST',
  'up-left': 'NW',
};

const MAX_TILT_DEG = 7.5;
const TILT_FALLOFF_PX = 420;

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function getDirectionFromDelta(dx, dy, deadZoneRadius) {
  const distance = Math.hypot(dx, dy);
  if (distance <= deadZoneRadius) {
    return 'center';
  }

  const angle = Math.atan2(dy, dx) * (180 / Math.PI);

  if (angle >= -22.5 && angle < 22.5) return 'right';
  if (angle >= 22.5 && angle < 67.5) return 'down-right';
  if (angle >= 67.5 && angle < 112.5) return 'down';
  if (angle >= 112.5 && angle < 157.5) return 'down-left';
  if (angle >= 157.5 || angle < -157.5) return 'left';
  if (angle >= -157.5 && angle < -112.5) return 'up-left';
  if (angle >= -112.5 && angle < -67.5) return 'up';
  return 'up-right';
}

export function CursorPortrait() {
  const containerRef = useRef(null);
  const rafRef = useRef(null);
  const [direction, setDirection] = useState('center');
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [loadedMap, setLoadedMap] = useState({ center: false });
  const [preloaded, setPreloaded] = useState(false);

  // Load center portrait first for fast LCP, then preload & decode the remaining 8 directions
  useEffect(() => {
    let active = true;

    const loadSingle = (dir) =>
      new Promise((resolve) => {
        const img = new Image();
        img.src = avatar.images[dir];
        const finish = () => {
          if (active) {
            setLoadedMap((prev) => (prev[dir] ? prev : { ...prev, [dir]: true }));
          }
          resolve();
        };
        if (typeof img.decode === 'function') {
          img.decode().then(finish).catch(finish);
        } else {
          img.onload = finish;
          img.onerror = finish;
        }
      });

    loadSingle('center').then(() => {
      if (!active) return;
      const others = AVATAR_DIRECTIONS.filter((d) => d !== 'center');
      Promise.all(others.map(loadSingle)).then(() => {
        if (active) setPreloaded(true);
      });
    });

    return () => {
      active = false;
    };
  }, []);

  // Detect touch-only devices and reduced-motion preference
  useEffect(() => {
    const touchQuery = window.matchMedia('(hover: none) and (pointer: coarse)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateMedia = () => {
      setIsTouchDevice(touchQuery.matches);
      setPrefersReducedMotion(motionQuery.matches);
    };

    updateMedia();
    touchQuery.addEventListener('change', updateMedia);
    motionQuery.addEventListener('change', updateMedia);

    return () => {
      touchQuery.removeEventListener('change', updateMedia);
      motionQuery.removeEventListener('change', updateMedia);
    };
  }, []);

  // Track cursor across the viewport on pointer-capable devices
  useEffect(() => {
    if (isTouchDevice) {
      setTilt({ rotateX: 0, rotateY: 0 });
      return undefined;
    }

    const handlePointerMove = (event) => {
      if (event.pointerType === 'touch') return;

      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }

      const clientX = event.clientX;
      const clientY = event.clientY;

      rafRef.current = requestAnimationFrame(() => {
        const el = containerRef.current;
        if (!el) return;

        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const dx = clientX - centerX;
        const dy = clientY - centerY;
        const deadZone = Math.min(rect.width, rect.height) * 0.24;

        const nextDirection = getDirectionFromDelta(dx, dy, deadZone);
        setDirection((prev) => (prev === nextDirection ? prev : nextDirection));

        if (!prefersReducedMotion) {
          const normX = clamp(dx / TILT_FALLOFF_PX, -1, 1);
          const normY = clamp(dy / TILT_FALLOFF_PX, -1, 1);
          setTilt({
            rotateX: Number((-normY * MAX_TILT_DEG).toFixed(2)),
            rotateY: Number((normX * MAX_TILT_DEG).toFixed(2)),
          });
        }
      });
    };

    const resetGaze = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      setDirection('center');
      setTilt({ rotateX: 0, rotateY: 0 });
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', resetGaze);
    window.addEventListener('blur', resetGaze);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', resetGaze);
      window.removeEventListener('blur', resetGaze);
    };
  }, [isTouchDevice, prefersReducedMotion]);

  // Tap-to-cycle interaction for touch devices (and keyboard/click accessibility)
  const handleCycleDirection = () => {
    setDirection((prev) => {
      const idx = AVATAR_DIRECTIONS.indexOf(prev);
      return AVATAR_DIRECTIONS[(idx + 1) % AVATAR_DIRECTIONS.length];
    });
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleCycleDirection();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setDirection('up');
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      setDirection('down');
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setDirection('left');
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      setDirection('right');
    } else if (event.key === 'Escape') {
      setDirection('center');
    }
  };

  const tiltStyle =
    !isTouchDevice && !prefersReducedMotion
      ? {
          transform: `perspective(900px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
          willChange: 'transform',
        }
      : undefined;

  // Fall back to center frame if the target directional frame is still downloading
  const visibleDirection = loadedMap[direction] ? direction : 'center';

  return (
    <div className="flex flex-col items-center lg:items-end">
      <div
        ref={containerRef}
        role="button"
        tabIndex={0}
        onClick={handleCycleDirection}
        onKeyDown={handleKeyDown}
        aria-label={`${avatar.alt}. Currently looking ${direction.replace('-', ' ')}. ${
          isTouchDevice ? 'Tap to cycle gaze direction.' : 'Tracks cursor movement.'
        }`}
        style={tiltStyle}
        className={`group relative aspect-square w-60 select-none overflow-hidden rounded-2xl border border-zinc-200 bg-[#ECEAE4] shadow-[0_12px_32px_-16px_rgba(0,0,0,0.14)] focus-visible:outline-2 focus-visible:outline-offset-4 dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-[0_16px_36px_-18px_rgba(0,0,0,0.65)] sm:w-68 lg:w-72 ${
          isTouchDevice && !prefersReducedMotion ? 'animate-gentle-idle cursor-pointer' : 'cursor-default'
        }`}
      >
        {/* All 9 frames stacked to guarantee instant, zero-flicker swaps once loaded */}
        {AVATAR_DIRECTIONS.map((dir) => {
          const isCenter = dir === 'center';
          const shouldMount = isCenter || loadedMap.center;
          if (!shouldMount) return null;

          const isActive = visibleDirection === dir;
          return (
            <img
              key={dir}
              src={avatar.images[dir]}
              alt={isCenter ? avatar.alt : ''}
              aria-hidden={!isCenter}
              draggable={false}
              loading="eager"
              fetchPriority={isCenter ? 'high' : 'low'}
              decoding="async"
              onLoad={() =>
                setLoadedMap((prev) => (prev[dir] ? prev : { ...prev, [dir]: true }))
              }
              className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-75 ${
                isActive ? 'z-10 opacity-100' : 'z-0 opacity-0'
              }`}
            />
          );
        })}

        {/* Subtle inner hairline frame for crisp editorial finish */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 rounded-2xl ring-1 ring-inset ring-black/6 dark:ring-white/8"
        />
      </div>

      {/* Minimalist monospace metadata caption */}
      <div className="mt-3 flex w-60 items-center justify-between px-0.5 font-mono text-[11px] tracking-wider text-zinc-500 dark:text-zinc-400 sm:w-68 lg:w-72">
        <span className="inline-flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full transition-colors duration-200 ${
              preloaded ? 'bg-emerald-600 dark:bg-emerald-400' : 'bg-zinc-400'
            }`}
          />
          {isTouchDevice ? 'TAP TO GLANCE' : 'TRACKING'}
        </span>
        <span className="uppercase text-zinc-700 dark:text-zinc-300">
          {DIRECTION_LABELS[direction]}
        </span>
      </div>
    </div>
  );
}
