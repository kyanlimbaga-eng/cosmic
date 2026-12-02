import { useRef } from 'react'
import { useSpaceScene } from '../hooks/useSpaceScene.js'

const trailPath = 'M 500 0 C 420 37 62 12 59 108 S 105 195 67 274 S 21 363 55 439 S 96 528 68 598 S 22 716 61 793 S 128 898 205 936 Q 302 974 500 1000'

export function EnergyTrail() {
  return (
    <svg className="cosmic-trail" viewBox="0 0 1000 1000" preserveAspectRatio="none" focusable="false">
      <path className="cosmic-trail-halo" d={trailPath} vectorEffect="non-scaling-stroke" />
      <path className="cosmic-trail-track" d={trailPath} vectorEffect="non-scaling-stroke" />
      <path className="cosmic-trail-signal" d={trailPath} pathLength="1000" vectorEffect="non-scaling-stroke" />
      <path className="cosmic-trail-current" d={trailPath} pathLength="1000" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

export default function CosmicBackground({ pageRef, sceneRef }) {
  const canvasRef = useRef(null)
  useSpaceScene(pageRef, canvasRef, sceneRef)

  return (
    <div className="cosmic-background" aria-hidden="true">
      <div className="cosmic-sky">
        <div className="cosmic-cloud cosmic-cloud-far" />
        <div className="cosmic-cloud cosmic-cloud-near" />
        <div className="cosmic-pointer-light" />
      </div>
      <div className="cosmic-origin" />
      <canvas className="space-starfield" ref={canvasRef} />
      <EnergyTrail />
    </div>
  )
}
