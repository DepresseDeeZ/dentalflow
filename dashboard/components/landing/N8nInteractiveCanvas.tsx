"use client";

import { useMemo, useState } from "react";
import type { LevelWorkflowSpec, NodeKind, WorkflowEdge } from "./workflow-graphs";

const KIND_ACCENT: Record<NodeKind, string> = {
  trigger: "#34d59a",
  code: "#94b5f7",
  gate: "#f59e0b",
  ai: "#00e599",
  notion: "#ffffff",
  action: "#648dff",
  error: "#f43f5e",
  cache: "#ade0eb",
};

const TONE_HEX: Record<NonNullable<WorkflowEdge["tone"]>, string> = {
  emerald: "#00e599",
  amber: "#f59e0b",
  rose: "#f43f5e",
  blue: "#648dff",
};

function getConnectedIds(spec: LevelWorkflowSpec, startId: string): Set<string> {
  const visited = new Set<string>([startId]);
  // Traverse upstream and downstream so hovering lights up the whole active chain
  const walk = (dir: "up" | "down") => {
    const queue = [startId];
    while (queue.length > 0) {
      const cur = queue.shift()!;
      for (const e of spec.edges) {
        const next = dir === "down" ? (e.from === cur ? e.to : null) : e.to === cur ? e.from : null;
        if (next && !visited.has(next)) {
          visited.add(next);
          queue.push(next);
        }
      }
    }
  };
  walk("up");
  walk("down");
  return visited;
}

export function N8nInteractiveCanvas({
  spec,
  theme = "dark",
}: {
  spec: LevelWorkflowSpec;
  theme?: "dark" | "mint";
}) {
  const [activeNodeId, setActiveNodeId] = useState<string>(spec.defaultNodeId);
  const [activeScenarioId, setActiveScenarioId] = useState<string | null>(
    spec.scenarios[0]?.id ?? null
  );
  const [spot, setSpot] = useState<{ x: number; y: number; inside: boolean }>({
    x: 0,
    y: 0,
    inside: false,
  });

  const isMint = theme === "mint";

  const activeNode = useMemo(
    () => spec.nodes.find((n) => n.id === activeNodeId) ?? spec.nodes[0],
    [spec.nodes, activeNodeId]
  );

  const highlightedNodes = useMemo(() => {
    if (activeScenarioId) {
      const sc = spec.scenarios.find((s) => s.id === activeScenarioId);
      if (sc) return new Set(sc.focusNodeIds);
    }
    return getConnectedIds(spec, activeNodeId);
  }, [spec, activeNodeId, activeScenarioId]);

  const nodeMap = useMemo(() => {
    const m = new Map(spec.nodes.map((n) => [n.id, n]));
    return m;
  }, [spec.nodes]);

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({ x: e.clientX - rect.left, y: e.clientY - rect.top, inside: true });
  }

  return (
    <div className="mt-8 space-y-4">
      {/* Top Scenario Switcher (hover or click to light up branches) */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {spec.scenarios.map((sc) => {
            const isActive = activeScenarioId === sc.id;
            return (
              <button
                key={sc.id}
                type="button"
                onMouseEnter={() => {
                  setActiveScenarioId(sc.id);
                  if (sc.focusNodeIds[0]) setActiveNodeId(sc.focusNodeIds[sc.focusNodeIds.length - 1]);
                }}
                onClick={() => {
                  setActiveScenarioId(sc.id);
                  if (sc.focusNodeIds[0]) setActiveNodeId(sc.focusNodeIds[sc.focusNodeIds.length - 1]);
                }}
                className={`t-press h-9 border px-3.5 font-mono text-[11px] uppercase tracking-wider ${
                  isMint
                    ? isActive
                      ? "border-[#0d221a] bg-[#0d221a] text-[#cae6dc]"
                      : "border-[#797d86]/60 bg-transparent text-[#0d221a] hover:border-[#0d221a]"
                    : isActive
                    ? "border-[#34d59a] bg-[#0d221a] text-[#cae6dc]"
                    : "border-[#494b50] bg-transparent text-[#94979e] hover:text-white"
                }`}
              >
                {sc.label}
              </button>
            );
          })}
        </div>
        <span
          className={`font-mono text-[11px] ${
            isMint ? "text-[#2b3b34]" : "text-[#61646b]"
          }`}
        >
          Hover any node · {spec.fileRef}
        </span>
      </div>

      {/* Main Interactive Dotted Canvas + Right Inspector */}
      <div className="grid gap-4 xl:grid-cols-12">
        {/* Interactive n8n Graph Canvas */}
        <div
          onPointerMove={handlePointerMove}
          onPointerLeave={() => setSpot((p) => ({ ...p, inside: false }))}
          className={`relative overflow-x-auto border xl:col-span-8 ${
            isMint
              ? "border-[#797d86]/50 bg-[#0d221a] df-canvas-dots"
              : "border-[#242628] bg-[#000000] df-canvas-dots"
          }`}
        >
          {/* Cursor-tracking spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-200"
            style={{
              opacity: spot.inside ? 1 : 0,
              background: `radial-gradient(280px circle at ${spot.x}px ${spot.y}px, rgba(0, 229, 153, 0.14), transparent 70%)`,
            }}
          />

          <svg
            viewBox={`0 0 ${spec.viewBoxW} ${spec.viewBoxH}`}
            className="relative z-10 min-w-[780px] w-full"
            role="img"
            aria-label={`Interactive n8n workflow diagram for Level ${spec.level}`}
          >
            {/* Bezier edges */}
            {spec.edges.map((edge, idx) => {
              const from = nodeMap.get(edge.from);
              const to = nodeMap.get(edge.to);
              if (!from || !to) return null;
              const fw = from.w ?? 138;
              const fh = from.h ?? 60;
              const tw = to.w ?? 138;
              const th = to.h ?? 60;

              const verticalDrop = Math.abs(from.x - to.x) < 20;
              const x1 = verticalDrop ? from.x + fw / 2 : from.x + fw;
              const y1 = verticalDrop ? from.y + fh : from.y + fh / 2;
              const x2 = verticalDrop ? to.x + tw / 2 : to.x;
              const y2 = verticalDrop ? to.y : to.y + th / 2;

              const d = verticalDrop
                ? `M ${x1} ${y1} L ${x2} ${y2}`
                : `M ${x1} ${y1} C ${x1 + 32} ${y1}, ${x2 - 32} ${y2}, ${x2} ${y2}`;

              const isHot = highlightedNodes.has(edge.from) && highlightedNodes.has(edge.to);
              const color = edge.tone ? TONE_HEX[edge.tone] : "#00e599";

              return (
                <g key={`${edge.from}-${edge.to}-${idx}`}>
                  <path
                    d={d}
                    fill="none"
                    stroke={isMint ? "#214235" : "#242628"}
                    strokeWidth={isHot ? 2 : 1.5}
                  />
                  {isHot && (
                    <path
                      d={d}
                      fill="none"
                      stroke={color}
                      strokeWidth="2.2"
                      className="df-lightning-path"
                      style={{ filter: `drop-shadow(0 0 6px ${color})` }}
                    />
                  )}
                  {edge.label && (
                    <text
                      x={(x1 + x2) / 2}
                      y={(y1 + y2) / 2 - 7}
                      textAnchor="middle"
                      fill={isHot ? color : "#61646b"}
                      fontSize="9"
                      fontFamily="var(--font-geist-mono), monospace"
                    >
                      {edge.label}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Authentic sharp n8n node cards */}
            {spec.nodes.map((node) => {
              const w = node.w ?? 138;
              const h = node.h ?? 60;
              const isHot = highlightedNodes.has(node.id);
              const isSelected = activeNode.id === node.id;
              const accent = KIND_ACCENT[node.kind];

              return (
                <g
                  key={node.id}
                  tabIndex={0}
                  role="button"
                  aria-label={`${node.label}: ${node.subtitle}`}
                  onMouseEnter={() => {
                    setActiveScenarioId(null);
                    setActiveNodeId(node.id);
                  }}
                  onFocus={() => {
                    setActiveScenarioId(null);
                    setActiveNodeId(node.id);
                  }}
                  onClick={() => {
                    setActiveScenarioId(null);
                    setActiveNodeId(node.id);
                  }}
                  className="cursor-pointer outline-none"
                >
                  <rect
                    x={node.x}
                    y={node.y}
                    width={w}
                    height={h}
                    fill={isSelected ? "#18191b" : "#0b0d0e"}
                    stroke={isSelected ? accent : isHot ? "#39a57d" : "#242628"}
                    strokeWidth={isSelected ? 1.75 : 1}
                    opacity={isHot ? 1 : 0.48}
                  />
                  {/* Left color accent bar */}
                  <rect
                    x={node.x}
                    y={node.y}
                    width="3"
                    height={h}
                    fill={accent}
                    opacity={isHot ? 1 : 0.4}
                  />
                  {/* Port dots */}
                  <circle cx={node.x} cy={node.y + h / 2} r="2.5" fill="#303236" />
                  <circle
                    cx={node.x + w}
                    cy={node.y + h / 2}
                    r="2.5"
                    fill={isHot ? accent : "#303236"}
                  />
                  <text
                    x={node.x + 11}
                    y={node.y + (h > 54 ? 25 : 22)}
                    fill={isHot ? "#ffffff" : "#94979e"}
                    fontSize="10.5"
                    fontWeight="600"
                    fontFamily="var(--font-ibm-plex), system-ui, sans-serif"
                  >
                    {node.label.length > 17 ? `${node.label.slice(0, 16)}…` : node.label}
                  </text>
                  <text
                    x={node.x + 11}
                    y={node.y + (h > 54 ? 42 : 38)}
                    fill={isSelected ? accent : "#797d86"}
                    fontSize="8.5"
                    fontFamily="var(--font-geist-mono), monospace"
                  >
                    {node.subtitle.length > 18 ? `${node.subtitle.slice(0, 17)}…` : node.subtitle}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Right Node Inspector */}
        <div className="flex flex-col border border-[#242628] bg-[#000000] xl:col-span-4">
          <div className="flex items-center justify-between border-b border-[#242628] bg-[#303236] px-4 py-2">
            <span className="truncate font-mono text-[11px] text-white">
              {activeNode.label}
            </span>
            <span
              className="shrink-0 font-mono text-[10px] uppercase tracking-wider"
              style={{ color: KIND_ACCENT[activeNode.kind] }}
            >
              {activeNode.kind}
            </span>
          </div>
          <div className="flex flex-1 flex-col justify-between p-4">
            <div className="space-y-2">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#61646b]">
                {activeNode.sourceFile}
              </p>
              <p className="text-xs leading-relaxed text-[#afb1b6]">{activeNode.rule}</p>
            </div>
            <pre className="mt-4 overflow-x-auto border border-[#242628] bg-[#0c0d0d] p-3 font-mono text-[11px] leading-relaxed text-[#cae6dc]">
              <code>{activeNode.sampleJson}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
