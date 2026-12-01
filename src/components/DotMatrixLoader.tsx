import React from 'react';

interface DotMatrixLoaderProps {
  /**
   * 81 live normalized intensities [0..1] driven directly by real runtime telemetry:
   * - Download chunks written to OPFS/IDB
   * - Real WebGPU shader workgroup dispatches (GPUComputePassEncoder.dispatchWorkgroups)
   * - Real live WebAssembly SharedArrayBuffer heap memory mutations across 81 memory slices
   *
   * Zero fake/looping CSS keyframes — if the engine stops mutating memory or dispatching GPU work,
   * the dots fade and stop moving. Transitions are smooth (380ms ease-out at <= 2.9 Hz sample rate)
   * with gentle opacity floor (0.14..0.95) for WCAG 2.3.1 photosensitive epilepsy safety.
   */
  activity: number[];
}

export const DotMatrixLoader: React.FC<DotMatrixLoaderProps> = ({ activity }) => {
  return (
    <div
      role="status"
      aria-label="Live processing activity"
      className="grid grid-cols-9 gap-1.5 p-2"
    >
      {Array.from({ length: 81 }, (_, idx) => {
        const level = Math.max(0, Math.min(1, activity[idx] ?? 0));
        const opacity = 0.14 + level * 0.81;
        const scale = 0.82 + level * 0.22;
        return (
          <span
            key={idx}
            className="rbg-dot-live w-1.5 h-1.5 rbg-pill bg-[#0d6efd]"
            style={{
              opacity: Number(opacity.toFixed(2)),
              transform: `scale(${scale.toFixed(2)})`,
            }}
          />
        );
      })}
    </div>
  );
};
