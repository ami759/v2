import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  Focus,
  Rotate3d,
} from 'lucide-react';
import { PRODUCTS, formatPrice, type Product } from '../data/products';
import { ResilientImage } from './ResilientImage';

interface HeroRackShowroomProps {
  onInspectJacket: (id: string) => void;
}

export function HeroRackShowroom({ onInspectJacket }: HeroRackShowroomProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const [rackOffsetX, setRackOffsetX] = useState(0);
  const [activeIndex, setActiveIndex] = useState(2);
  const [hoveredProduct, setHoveredProduct] = useState<Product | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [webglReady, setWebglReady] = useState(true);

  const dragStartXRef = useRef(0);
  const dragOriginOffsetRef = useRef(0);
  const movedDistanceRef = useRef(0);
  const rackTargetXRef = useRef(0);

  useEffect(() => {
    rackTargetXRef.current = rackOffsetX;
  }, [rackOffsetX]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglReady(false);
      return;
    }

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x161310, 0.045);

    const width = canvas.clientWidth || 1200;
    const height = canvas.clientHeight || 520;
    renderer.setSize(width, height, false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.45, 8.4);

    // Three-Point Studio Lighting
    const ambient = new THREE.AmbientLight(0xfff5ea, 0.95);
    scene.add(ambient);

    const keySpot = new THREE.SpotLight(0xffe4c4, 2.2, 32, Math.PI / 4, 0.55);
    keySpot.position.set(0, 6.5, 5.5);
    scene.add(keySpot);

    const rimLight = new THREE.DirectionalLight(0xc8a487, 0.9);
    rimLight.position.set(-4, 3, -5);
    scene.add(rimLight);

    // Matte Dark Studio Floor
    const floorGeo = new THREE.PlaneGeometry(34, 16);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x1a1512,
      roughness: 0.62,
      metalness: 0.22,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -2.25;
    scene.add(floor);

    // Brushed Bronze Architectural Rack Pillars & Crossbeam
    const bronzeMat = new THREE.MeshStandardMaterial({
      color: 0xc8a487,
      roughness: 0.3,
      metalness: 0.85,
    });
    const pillarGeo = new THREE.CylinderGeometry(0.04, 0.04, 5.2, 20);
    const leftPillar = new THREE.Mesh(pillarGeo, bronzeMat);
    leftPillar.position.set(-5.6, 0.35, -1.6);
    scene.add(leftPillar);

    const rightPillar = new THREE.Mesh(pillarGeo, bronzeMat);
    rightPillar.position.set(5.6, 0.35, -1.6);
    scene.add(rightPillar);

    const railGeo = new THREE.CylinderGeometry(0.035, 0.035, 11.4, 24);
    const topRail = new THREE.Mesh(railGeo, bronzeMat);
    topRail.rotation.z = Math.PI / 2;
    topRail.position.set(0, 2.9, -1.6);
    scene.add(topRail);

    // Subtle Studio Pedestal Accent Ring
    const ringGeo = new THREE.RingGeometry(2.6, 2.66, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xc8a487,
      transparent: true,
      opacity: 0.16,
      side: THREE.DoubleSide,
    });
    const floorRing = new THREE.Mesh(ringGeo, ringMat);
    floorRing.rotation.x = -Math.PI / 2;
    floorRing.position.y = -2.24;
    scene.add(floorRing);

    const handleResize = () => {
      if (!canvas || !renderer) return;
      const w = canvas.clientWidth || 1200;
      const h = canvas.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    window.addEventListener('resize', handleResize);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglReady(false);
    };
    const handleContextRestored = () => {
      setWebglReady(true);
    };
    canvas.addEventListener('webglcontextlost', handleContextLost);
    canvas.addEventListener('webglcontextrestored', handleContextRestored);

    let rafId = 0;
    let smoothedCamX = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const targetCamX = (-rackTargetXRef.current / 420) * 1.4;
      smoothedCamX += (targetCamX - smoothedCamX) * (prefersReducedMotion ? 1 : 0.08);
      camera.position.x = smoothedCamX;
      camera.lookAt(smoothedCamX * 0.4, 0.1, 0);
      renderer?.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);
      floorGeo.dispose();
      floorMat.dispose();
      bronzeMat.dispose();
      pillarGeo.dispose();
      railGeo.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      renderer?.dispose();
    };
  }, []);

  const clampOffset = (val: number) => Math.max(-420, Math.min(420, val));

  const nudgeRack = (dir: number) => {
    setRackOffsetX((prev) => clampOffset(prev + dir * 220));
  };

  const resetRackCamera = () => {
    setRackOffsetX(0);
    setActiveIndex(2);
  };

  const focusRackIndex = (idx: number) => {
    setActiveIndex(idx);
    const centerOffset = (2.5 - idx) * 140;
    setRackOffsetX(clampOffset(centerOffset));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    dragStartXRef.current = e.clientX;
    dragOriginOffsetRef.current = rackOffsetX;
    movedDistanceRef.current = 0;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartXRef.current;
    movedDistanceRef.current = Math.abs(dx);
    setRackOffsetX(clampOffset(dragOriginOffsetRef.current + dx));
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handleJacketClick = (prod: Product, idx: number) => {
    if (movedDistanceRef.current > 8) return;
    setActiveIndex(idx);
    onInspectJacket(prod.id);
  };

  return (
    <section
      id="hero-showroom"
      className="relative min-h-screen bg-dark-surface text-dark-on-surface pt-20 flex flex-col justify-between overflow-hidden"
    >
      {/* Ambient Studio Top Lighting */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-dark-primary-container/35 to-transparent" />

      {/* Hero Copy Overlay (Top) */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-gutter-md lg:px-page-margin pt-gutter-lg lg:pt-gutter-xl flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg pointer-events-none">
        <div className="max-w-xl flex flex-col gap-gutter-sm pointer-events-auto">
          <span className="font-mono text-mono-md text-accent uppercase tracking-widest">
            WINTER 2026 · 3D ATELIER SHOWROOM
          </span>
          <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface text-balance">
            رگال سه‌بعدی کاپشن‌های لوکس؛ لمسِ دیجیتالِ معماریِ پوشاک
          </h1>
          <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty max-w-prose">
            رگال را با ماوس یا لمس حرکت دهید، روی هر کاپشن مکث کنید و برای جداسازی از رگال و بررسی دقیق متریال، سایز و رنگ کلیک کنید.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-md pointer-events-auto">
          <a
            href="#collection"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-dark-primary text-dark-on-primary hover:bg-accent transition-transform duration-150 active:scale-95 whitespace-nowrap shrink-0"
          >
            <span className="font-label text-label-lg">کاوش در کلکسیون</span>
            <ArrowDown className="w-4 h-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => onInspectJacket('AV-03')}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full border border-dark-outline text-dark-on-surface hover:bg-dark-surface-container-high transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Rotate3d className="w-4 h-4" aria-hidden="true" />
            <span className="font-label text-label-lg">خرید فوری منتخب</span>
          </button>
        </div>
      </div>

      {/* 3D Interactive Clothing Rack Stage */}
      <div
        ref={stageRef}
        id="rack-stage-container"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className={`relative flex-1 w-full min-h-[460px] lg:min-h-[540px] flex items-center justify-center my-gutter-md overflow-hidden select-none ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {/* Three.js WebGL Architectural Rack & Studio Floor */}
        {webglReady ? (
          <canvas
            ref={canvasRef}
            id="three-rack-canvas"
            className="absolute inset-0 w-full h-full block pointer-events-none"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-b from-dark-surface via-dark-surface-container-low to-dark-surface-dim pointer-events-none" />
        )}

        {/* Brushed Bronze Top Rail + Hanging Jackets in 3D Perspective */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-gutter-md flex flex-col items-center">
          <div className="w-full h-1.5 rounded-full bg-gradient-to-r from-dark-outline-variant via-accent to-dark-outline-variant shadow-lg mb-gutter-xs" />
          <div
            className="w-full flex items-start justify-center gap-gutter-md lg:gap-gutter-lg py-gutter-sm transition-transform duration-300 ease-out"
            style={{
              perspective: '1200px',
              transform: `translateX(${rackOffsetX}px)`,
            }}
          >
            {PRODUCTS.map((prod, idx) => {
              const isFocused = activeIndex === idx;
              return (
                <div
                  key={prod.id}
                  onClick={() => handleJacketClick(prod, idx)}
                  onMouseEnter={() => setHoveredProduct(prod)}
                  onMouseLeave={() => setHoveredProduct(null)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onInspectJacket(prod.id);
                    }
                  }}
                  aria-label={`${prod.name} - ${formatPrice(prod.price)}`}
                  className={`group relative w-44 sm:w-48 lg:w-52 shrink-0 flex flex-col items-center cursor-pointer transition-transform duration-300 ease-out hover:-translate-y-2 hover:scale-105 focus-visible:outline-2 focus-visible:outline-accent rounded-md ${
                    isFocused ? '-translate-y-1' : ''
                  }`}
                >
                  {/* Metallic Hanger Hook */}
                  <div className="w-6 h-5 border-t-2 border-r-2 border-l-2 border-accent rounded-t-full -mb-1" />
                  <div className="w-24 h-2 rounded-full bg-dark-primary-container border border-accent/60 mb-gutter-xs" />

                  {/* Jacket Silhouette Frame */}
                  <div className="w-full h-64 sm:h-72 rounded-md overflow-hidden bg-light-surface-container border border-dark-outline-variant/60 shadow-2xl group-hover:border-accent transition-all duration-300">
                    <ResilientImage
                      src={prod.image}
                      alt={prod.name}
                      fallbackTitle={prod.name}
                      fallbackColorHex={prod.colorHex}
                      className="w-full h-full object-contain p-gutter-xs pointer-events-none"
                    />
                  </div>

                  <div className="mt-gutter-sm text-center opacity-85 group-hover:opacity-100 transition-opacity">
                    <span className="block font-display text-title-md text-dark-on-surface leading-tight">
                      {prod.brand}
                    </span>
                    <span className="block font-mono text-label-sm text-accent tabular-nums">
                      {formatPrice(prod.price)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Floating Hover Tooltip on Rack */}
        {hoveredProduct && (
          <div className="pointer-events-none absolute bottom-12 left-1/2 -translate-x-1/2 z-20 px-gutter-lg py-gutter-md rounded-md bg-dark-surface-container/95 border border-dark-outline-variant shadow-2xl flex items-center gap-gutter-lg backdrop-blur-md">
            <div className="flex flex-col">
              <span className="font-mono text-mono-md text-accent">
                {hoveredProduct.brand}
              </span>
              <span className="font-headline text-title-md text-dark-on-surface whitespace-nowrap">
                {hoveredProduct.name}
              </span>
            </div>
            <div className="h-8 w-px bg-dark-outline-variant" />
            <div className="flex flex-col items-end">
              <span className="font-mono text-mono-md text-dark-primary tabular-nums whitespace-nowrap">
                {formatPrice(hoveredProduct.price)}
              </span>
              <span className="font-label text-label-sm text-dark-on-surface-variant whitespace-nowrap">
                کلیک برای جداسازی از رگال
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Rack Controls & Scroll Indicator */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-gutter-md lg:px-page-margin pb-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md border-t border-dark-outline-variant/30 pt-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={() => nudgeRack(-1)}
            aria-label="حرکت رگال به راست"
            className="w-10 h-10 rounded-full border border-dark-outline-variant flex items-center justify-center hover:bg-dark-surface-container-high transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => nudgeRack(1)}
            aria-label="حرکت رگال به چپ"
            className="w-10 h-10 rounded-full border border-dark-outline-variant flex items-center justify-center hover:bg-dark-surface-container-high transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={resetRackCamera}
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full border border-dark-outline-variant text-dark-on-surface-variant hover:text-dark-on-surface hover:bg-dark-surface-container-high transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Focus className="w-4 h-4" aria-hidden="true" />
            <span className="font-label text-label-md">بازنشانی دوربین</span>
          </button>
        </div>

        {/* Quick Jacket Selector Dots */}
        <div className="flex items-center gap-gutter-sm" role="group" aria-label="انتخاب سریع کاپشن روی رگال">
          {PRODUCTS.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => focusRackIndex(idx)}
              aria-label={`انتخاب ${p.name}`}
              aria-pressed={activeIndex === idx}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                activeIndex === idx
                  ? 'w-7 bg-accent'
                  : 'w-2.5 bg-dark-outline hover:bg-accent/75'
              }`}
            />
          ))}
        </div>

        <a
          href="#collection"
          className="hidden md:inline-flex items-center gap-gutter-xs text-dark-on-surface-variant hover:text-accent transition-colors whitespace-nowrap shrink-0"
        >
          <span className="font-label text-label-md">اسکرول به کلکسیون</span>
          <ArrowDown className="w-4 h-4 animate-bounce" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
