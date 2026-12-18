import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import DeckGL from "@deck.gl/react";
import { _GlobeView as GlobeView } from "@deck.gl/core";
import { ArcLayer, GeoJsonLayer, PathLayer, ScatterplotLayer, TextLayer } from "@deck.gl/layers";
import type { MapArc, MapNode } from "../data/sample";

type Props = {
  nodes: MapNode[];
  arcs: MapArc[];
};

type ViewState = {
  longitude: number;
  latitude: number;
  zoom: number;
  minZoom?: number;
  maxZoom?: number;
};

type LandCollection = {
  type: "FeatureCollection";
  features: unknown[];
};

const GLOBE_VIEW = new GlobeView({
  id: "globe",
  controller: true,
  resolution: 3,
});

const INITIAL_VIEW: ViewState = {
  longitude: -40,
  latitude: 12,
  zoom: 1.15,
  minZoom: 0.2,
  maxZoom: 6,
};

const SPIN_DEG_PER_SEC = 7;
const RESUME_SPIN_MS = 6500;

function nodeColor(kind: string): [number, number, number, number] {
  switch (kind) {
    case "hub":
    case "home":
      return [255, 43, 214, 235];
    case "summit":
      return [247, 179, 43, 235];
    case "relay":
      return [45, 226, 230, 230];
    case "swarm":
      return [185, 103, 255, 230];
    case "sink":
      return [5, 255, 161, 230];
    default:
      return [45, 226, 230, 210];
  }
}

function buildGraticule(): { path: [number, number][] }[] {
  const lines: { path: [number, number][] }[] = [];
  for (let lat = -60; lat <= 60; lat += 30) {
    const path: [number, number][] = [];
    for (let lng = -180; lng <= 180; lng += 6) path.push([lng, lat]);
    lines.push({ path });
  }
  for (let lng = -180; lng < 180; lng += 30) {
    const path: [number, number][] = [];
    for (let lat = -80; lat <= 80; lat += 4) path.push([lng, lat]);
    lines.push({ path });
  }
  return lines;
}

const GRATICULE = buildGraticule();

export default function NeonMapCanvas({ nodes, arcs }: Props) {
  const [hover, setHover] = useState("Drag to orbit · spinning bot mesh");
  const [tick, setTick] = useState(0);
  const [land, setLand] = useState<LandCollection | null>(null);
  const [viewState, setViewState] = useState<ViewState>(INITIAL_VIEW);
  const spinningRef = useRef(true);
  const resumeTimer = useRef<number | null>(null);
  const reduceMotion = useRef(false);

  useEffect(() => {
    reduceMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion.current) spinningRef.current = false;
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => setTick((t) => t + 1), 350);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch("./world-110m.geojson")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!cancelled && data?.type === "FeatureCollection") {
          setLand(data as LandCollection);
        }
      })
      .catch(() => {
        /* globe still shows nodes if land fails to load */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (spinningRef.current && !reduceMotion.current) {
        setViewState((v) => ({
          ...v,
          longitude: ((v.longitude + dt * SPIN_DEG_PER_SEC + 540) % 360) - 180,
        }));
      }
      raf = window.requestAnimationFrame(step);
    };
    raf = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const pauseSpin = useCallback(() => {
    spinningRef.current = false;
    if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => {
      if (!reduceMotion.current) spinningRef.current = true;
    }, RESUME_SPIN_MS);
  }, []);

  const layers = useMemo(() => {
    const pulse = 0.55 + Math.sin(tick * 0.12) * 0.3;
    const list = [
      new PathLayer({
        id: "globe-graticule",
        data: GRATICULE,
        getPath: (d: { path: [number, number][] }) => d.path,
        getColor: [45, 226, 230, 55],
        getWidth: 1,
        widthMinPixels: 1,
        pickable: false,
      }),
    ];

    if (land) {
      list.push(
        new GeoJsonLayer({
          id: "globe-land",
          data: land as never,
          stroked: true,
          filled: true,
          getFillColor: [18, 42, 72, 210],
          getLineColor: [45, 226, 230, 140],
          getLineWidth: 1,
          lineWidthMinPixels: 0.6,
          pickable: false,
        }),
      );
    }

    list.push(
      new ArcLayer({
        id: "bot-arcs",
        data: arcs,
        getSourcePosition: (d: MapArc) => d.source,
        getTargetPosition: (d: MapArc) => d.target,
        getSourceColor: [45, 226, 230, 230],
        getTargetColor: [255, 43, 214, 230],
        getWidth: 2.4,
        getHeight: 0.45,
        greatCircle: true,
        pickable: true,
        onHover: (info) => {
          const obj = info.object as MapArc | null;
          setHover(obj ? obj.label : "Drag to orbit · spinning bot mesh");
        },
      }),
      new ScatterplotLayer({
        id: "bot-nodes",
        data: nodes,
        getPosition: (d: MapNode) => [d.longitude, d.latitude],
        getRadius: (d: MapNode) => 90000 + d.intensity * 140000 * pulse,
        radiusUnits: "meters",
        getFillColor: (d: MapNode) => nodeColor(d.kind),
        getLineColor: [255, 255, 255, 190],
        lineWidthMinPixels: 1,
        stroked: true,
        pickable: true,
        onHover: (info) => {
          const obj = info.object as MapNode | null;
          setHover(
            obj
              ? `${obj.name} · ${obj.kind}`
              : "Drag to orbit · spinning bot mesh",
          );
        },
      }),
      new TextLayer({
        id: "bot-labels",
        data: nodes.filter((n) =>
          ["hub", "home", "summit", "relay", "sink"].includes(n.kind),
        ),
        getPosition: (d: MapNode) => [d.longitude, d.latitude],
        getText: (d: MapNode) => d.name.toUpperCase(),
        getSize: 11,
        getColor: [244, 236, 255, 220],
        getTextAnchor: "middle",
        getAlignmentBaseline: "top",
        getPixelOffset: [0, 16],
        fontFamily: "Orbitron, sans-serif",
        outlineWidth: 2,
        outlineColor: [10, 2, 24, 220],
      }),
    );

    return list;
  }, [arcs, land, nodes, tick]);

  return (
    <>
      <DeckGL
        views={GLOBE_VIEW}
        viewState={viewState}
        controller
        layers={layers}
        onViewStateChange={({ viewState: next, interactionState }) => {
          const vs = next as ViewState;
          setViewState({
            longitude: vs.longitude,
            latitude: vs.latitude,
            zoom: vs.zoom,
            minZoom: INITIAL_VIEW.minZoom,
            maxZoom: INITIAL_VIEW.maxZoom,
          });
          if (interactionState?.isDragging || interactionState?.isZooming) {
            pauseSpin();
          }
        }}
        style={{
          background:
            "radial-gradient(circle at 50% 45%, #1a0a33 0%, #05010c 62%, #020108 100%)",
        }}
        getTooltip={({ object }) =>
          object && "label" in object
            ? { text: String((object as MapArc).label) }
            : object && "name" in object
              ? { text: `${(object as MapNode).name} · ${(object as MapNode).kind}` }
              : null
        }
      />
      <div className="map-caption">
        <strong>Bot network globe</strong>
        {hover}
      </div>
    </>
  );
}
