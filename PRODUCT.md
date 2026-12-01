# Product

## Register

product

## Users
Designers, photographers, e-commerce sellers, and everyday users who need clean, instant background removal from photos directly in their browser without uploading files to external servers or paying per-image credits.

## Product Purpose
A 100% client-side, offline-capable background removal web application modeled directly on remove.bg's visual layout, interaction flow, and editing workspace, powered locally by `onnx-community/BiRefNet-ONNX` stored in OPFS (with IndexedDB fallback).

## Brand Personality
Crisp, utilitarian, approachable. Direct and functional like remove.bg: bright white canvas, high-contrast slate typography (`#2b3240`), signature remove.bg blue primary CTAs (`#0d6efd` / `#0066ff`), warm yellow badge accents (`#ffc107`), and clean checkerboard transparency views.

## Anti-references
- Generic AI SaaS landing pages (dark mode neon glows, purple/indigo gradients, gradient text, sparkles, fake user counters).
- "Tasteful default" warm cream/beige backgrounds paired with serif headings and sage green accents.
- Cluttered multi-panel photo editors that hide the primary drag-and-drop upload action.

## Design Principles
- **Zero-friction entry**: The drag-and-drop upload card, sample image quick-picks, and clipboard paste work immediately above the fold, matching remove.bg's two-column hero split.
- **Transparent local storage control**: Clearly indicate whether the BiRefNet ONNX model is cached in OPFS or IndexedDB, show accurate download progress with byte counts, and work seamlessly offline via Service Worker once cached.
- **Studio-grade cutout inspection**: Provide remove.bg's signature tabbed editor (Original vs. Removed Background, Before/After split slider, Magic Brush Erase/Restore, Background Color/Photo/Blur replacement, and HD PNG download).

## Accessibility & Inclusion
WCAG AA contrast compliance (≥4.5:1 on body copy and controls), full keyboard navigation for upload, brush size adjustment, undo/redo, and `prefers-reduced-motion` support.
