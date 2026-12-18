import { lazy, Suspense, useEffect, useRef, useState } from "react";
import type { MapArc, MapNode } from "../data/sample";

type Props = {
  nodes: MapNode[];
  arcs: MapArc[];
};

/** deck.gl is heavy WebGL — only mount when the section is near the viewport. */
const NeonMapCanvas = lazy(() => import("./NeonMapCanvas"));

export function NeonMap({ nodes, arcs }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setActive(true);
      },
      { rootMargin: "200px 0px", threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="section" id="map" ref={sectionRef}>
      <div className="section-head">
        <h2>Neon Map</h2>
        <p>
          A spinning globe of Fishbowl bot networks — swarm hubs, relay hops, and
          great-circle links from Colorado Springs to Kilimanjaro.
        </p>
      </div>
      <div className="map-wrap map-wrap-globe">
        {active ? (
          <Suspense
            fallback={
              <div className="map-placeholder">Spinning up the bot globe…</div>
            }
          >
            <NeonMapCanvas nodes={nodes} arcs={arcs} />
          </Suspense>
        ) : (
          <div className="map-placeholder">Scroll to ignite the bot globe</div>
        )}
      </div>
    </section>
  );
}
