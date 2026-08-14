#   RoboViewer — R3F 3D Product Viewer

Interactive 3D robot product viewer built with React Three Fiber + drei.
FlyRank AI Internship — Week 6 Live Session deliverable.

## Live Demo

[Deploy URL here]

## Tech Stack

- Next.js 15 + TypeScript
- React Three Fiber (R3F)
- drei helpers (OrbitControls, Environment, ContactShadows, Stars)
- Three.js

## Features

- ✅ Procedural 3D robot (no external GLB needed)
- ✅ Floating + rotation animation
- ✅ Glowing eyes that pulse
- ✅ OrbitControls — drag to rotate, scroll to zoom
- ✅ Environment map reflections
- ✅ Star field background
- ✅ Contact shadows
- ✅ Static fallback for mobile/reduced-motion
- ✅ Lazy loaded canvas (never blocks LCP)

---



## 3D Performance Budget Checklist

Use this checklist before shipping any 3D element to production.

### Loading

- [ ] Canvas is lazy loaded with `dynamic(() => import(...), { ssr: false })`
- [ ] Suspense fallback shown while loading
- [ ] 3D never blocks LCP (Largest Contentful Paint)
- [ ] Static image/CSS fallback exists for no-JS or error states



### Models (if using GLTF/GLB)

- [ ] Model compressed with DRACO or meshopt
- [ ] Model size < 1MB after compression
- [ ] Textures resized to max 1024x1024
- [ ] Used `gltfjsx` to convert GLB to JSX component
- [ ] Model validated at gltf.report



### Rendering

- [ ] `dpr={[1, 2]}` — devicePixelRatio capped at 2
- [ ] Canvas only renders when visible (IntersectionObserver)
- [ ] `shadows` only enabled if needed
- [ ] Shadow map size ≤ 1024x1024
- [ ] No unnecessary `useFrame` loops



### Accessibility & UX

- [ ] `prefers-reduced-motion` respected — static fallback shown
- [ ] Low-power device detection — fallback for weak GPUs
- [ ] Mobile fallback (static image or CSS illustration)
- [ ] Keyboard accessible (OrbitControls supports keyboard)



### Performance Targets

- [ ] FPS ≥ 60 on desktop
- [ ] FPS ≥ 30 on mid-range mobile
- [ ] LCP not impacted by 3D load
- [ ] Total 3D bundle < 200KB gzipped

---



## 3D Perf Cost (This Project)


| Metric                | Value                 |
| --------------------- | --------------------- |
| R3F + Three.js bundle | ~180KB gzipped        |
| Canvas render cost    | ~2ms/frame (desktop)  |
| LCP impact            | 0ms (lazy loaded)     |
| Mobile behavior       | Static fallback shown |
| Reduced motion        | Static fallback shown |


---



## How to Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)