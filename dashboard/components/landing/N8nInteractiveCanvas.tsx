"use client";

import { Check, Pause, Play } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { ServiceIcon } from "../BrandIcons";
import type { LevelWorkflowSpec, NodeKind, WorkflowEdge, WorkflowNode } from "./workflow-graphs";

const KIND_ACCENT: Record<NodeKind, string> = {
  trigger: "#34d59a",
  code: "#f59e0b",
  gate: "#22c55e",
  ai: "#60a5fa",
  notion: "#ffffff",
  action: "#818cf8",
  error: "#f43f5e",
  cache: "#ade0eb",
};

const NODE_SIZE = 76;
const SCALE_X = 0.86;
const SCALE_Y = 0.88;
const PAD_X = 48;
const PAD_Y = 44;

interface MeasuredWire {
  key: string;
  edge: WorkflowEdge;
  d: string;
  lx: number;
  ly: number;
  portLabel?: string;
}

function N8nNodeTile({
  node,
  left,
  top,
  isHot,
  isSelected,
  isLiveStep,
  accent,
  onSelect,
}: {
  node: WorkflowNode;
  left: number;
  top: number;
  isHot: boolean;
  isSelected: boolean;
  isLiveStep: boolean;
  accent: string;
  onSelect: () => void;
}) {
  const kindColor = KIND_ACCENT[node.kind];
  const ports = node.outputs ?? [{ id: "main" as const }];
  const isEndStub = node.subtitle.includes("unconnected");

  return (
    <div
      className="absolute z-10 flex flex-col items-center"
      style={{
        left: `${left}px`,
        top: `${top}px`,
        width: `${NODE_SIZE}px`,
      }}
    >
      {/* Square-ish n8n Node Tile (rounded-l pill for Triggers, matching real n8n) */}
      <div className="relative" style={{ width: `${NODE_SIZE}px`, height: `${NODE_SIZE}px` }}>
        <button
          type="button"
          onMouseEnter={onSelect}
          onFocus={onSelect}
          onClick={onSelect}
          className={`t-press relative flex h-full w-full items-center justify-center border-[1.75px] transition-colors ${
            node.isTrigger ? "rounded-l-[34px] rounded-r-[12px]" : "rounded-[14px]"
          } ${isEndStub ? "border-dashed" : ""}`}
          style={{
            backgroundColor: isSelected ? "#26282b" : isEndStub ? "#111214" : "#1c1d20",
            borderColor: isLiveStep || isSelected ? accent : isHot ? "#22c55e" : "#494b50",
            boxShadow: isLiveStep
              ? `0 0 22px ${accent}40`
              : isHot
              ? "0 0 12px rgba(34,197,94,0.16)"
              : undefined,
            opacity: isHot || isSelected ? 1 : 0.72,
          }}
        >
          <span style={{ color: isEndStub ? "#f43f5e" : kindColor }}>
            <ServiceIcon brand={node.brand} className="h-7 w-7" />
          </span>

          {/* Tiny n8n green checkmark badge on executed/hot nodes */}
          {isHot && !isEndStub && (
            <span
              aria-hidden="true"
              className="absolute bottom-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full"
              style={{ backgroundColor: accent === "#f43f5e" ? "#f43f5e" : "#22c55e" }}
            >
              <Check className="h-2.5 w-2.5 stroke-[3] text-[#050607]" />
            </span>
          )}
        </button>

        {/* Left Input Port Dot */}
        {!node.isTrigger && (
          <span
            data-in-port={node.id}
            aria-hidden="true"
            className="pointer-events-none absolute -left-[6px] top-1/2 z-20 h-3 w-3 -translate-y-1/2 rounded-full border-[1.5px]"
            style={{
              borderColor: isHot ? accent : "#797d86",
              backgroundColor: "#26282b",
            }}
          />
        )}

        {/* Right Output Port Dot(s) stacked true/false for IF nodes */}
        {!isEndStub &&
          ports.map((port, idx) => {
            const topPct = ports.length === 1 ? "50%" : idx === 0 ? "34%" : "66%";
            const dotColor =
              port.id === "error"
                ? "#f43f5e"
                : port.id === "false"
                ? "#94979e"
                : isHot
                ? accent
                : "#797d86";

            return (
              <span
                key={port.id}
                data-out-port={`${node.id}:${port.id}`}
                aria-hidden="true"
                className="pointer-events-none absolute -right-[6px] z-20 h-3 w-3 -translate-y-1/2 rounded-full border-[1.5px]"
                style={{
                  top: topPct,
                  borderColor: dotColor,
                  backgroundColor: "#26282b",
                }}
              />
            );
          })}
      </div>

      {/* Node Label Directly Beneath Tile (exact n8n style) */}
      <p
        className="mt-2 w-[144px] text-center text-[11.5px] font-medium leading-tight"
        style={{ color: isHot || isSelected ? "#f5f7f6" : "#94979e" }}
      >
        {node.label}
      </p>
    </div>
  );
}

export function N8nInteractiveCanvas({
  spec,
  theme = "dark",
}: {
  spec: LevelWorkflowSpec;
  theme?: "dark" | "mint";
}) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [scenarioId, setScenarioId] = useState<string>(spec.scenarios[0].id);
  const [activeNodeId, setActiveNodeId] = useState<string>(spec.defaultNodeId);
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [playing, setPlaying] = useState<boolean>(true);
  const [wires, setWires] = useState<MeasuredWire[]>([]);
  const [spot, setSpot] = useState<{ x: number; y: number; inside: boolean }>({
    x: 0,
    y: 0,
    inside: false,
  });

  const isMint = theme === "mint";

  const scenario = useMemo(
    () => spec.scenarios.find((s) => s.id === scenarioId) ?? spec.scenarios[0],
    [spec.scenarios, scenarioId]
  );

  // Normalize exact n8n JSON [x, y] positions to canvas coordinates
  const layout = useMemo(() => {
    const xs = spec.nodes.map((n) => n.x);
    const ys = spec.nodes.map((n) => n.y);
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);

    const posMap = new Map<string, { left: number; top: number }>();
    for (const n of spec.nodes) {
      posMap.set(n.id, {
        left: PAD_X + (n.x - minX) * SCALE_X,
        top: PAD_Y + (n.y - minY) * SCALE_Y,
      });
    }

    const groupPos = (spec.groupLabels ?? []).map((g) => ({
      text: g.text,
      left: PAD_X + (g.x - minX) * SCALE_X,
      top: PAD_Y + (g.y - minY) * SCALE_Y,
    }));

    return {
      posMap,
      groupPos,
      width: Math.max(920, PAD_X * 2 + (maxX - minX) * SCALE_X + NODE_SIZE + 48),
      height: Math.max(300, PAD_Y * 2 + (maxY - minY) * SCALE_Y + NODE_SIZE + 48),
    };
  }, [spec.nodes, spec.groupLabels]);

  useEffect(() => {
    if (!playing) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setStepIdx((prev) => (prev + 1) % scenario.steps.length);
    }, 1800);
    return () => window.clearInterval(timer);
  }, [playing, scenario]);

  // Measure real DOM port dot centers and build exact n8n cubic Bezier / wrap-back wires
  useEffect(() => {
    const container = canvasRef.current;
    if (!container) return;

    const nodeById = new Map(spec.nodes.map((n) => [n.id, n]));

    const measure = () => {
      const cRect = container.getBoundingClientRect();
      const nextWires: MeasuredWire[] = [];

      for (const edge of spec.edges) {
        const outEl = container.querySelector<HTMLElement>(
          `[data-out-port="${edge.from}:${edge.fromPort}"]`
        );
        const inEl = container.querySelector<HTMLElement>(`[data-in-port="${edge.to}"]`);
        if (!outEl || !inEl) continue;

        const oRect = outEl.getBoundingClientRect();
        const iRect = inEl.getBoundingClientRect();

        const sx = oRect.left - cRect.left + oRect.width / 2;
        const sy = oRect.top - cRect.top + oRect.height / 2;
        const tx = iRect.left - cRect.left + iRect.width / 2;
        const ty = iRect.top - cRect.top + iRect.height / 2;

        const srcNode = nodeById.get(edge.from);
        const portObj = srcNode?.outputs?.find((p) => p.id === edge.fromPort);

        let d: string;
        let lx: number;
        let ly: number;

        if (tx <= sx + 12) {
          // Real n8n wrap-back wire (e.g. L3 Get All Inquiries [380,220] -> Get All Errors [380,400])
          const midY = (sy + ty) / 2;
          const outPad = 36;
          d =
            `M ${sx} ${sy} ` +
            `C ${sx + outPad} ${sy}, ${sx + outPad} ${midY}, ${sx - 12} ${midY} ` +
            `L ${tx + 12} ${midY} ` +
            `C ${tx - outPad} ${midY}, ${tx - outPad} ${ty}, ${tx} ${ty}`;
          lx = (sx + tx) / 2;
          ly = midY;
        } else {
          const dx = Math.max(36, (tx - sx) * 0.48);
          d = `M ${sx} ${sy} C ${sx + dx} ${sy}, ${tx - dx} ${ty}, ${tx} ${ty}`;
          lx = sx + 22;
          ly = sy + (ty - sy) * 0.14;
        }

        nextWires.push({
          key: `${edge.from}:${edge.fromPort}->${edge.to}`,
          edge,
          d,
          lx,
          ly,
          portLabel: portObj?.label,
        });
      }

      setWires(nextWires);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(container);
    window.addEventListener("resize", measure, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [spec.edges, spec.nodes, layout]);

  const liveStep = scenario.steps[stepIdx] ?? scenario.steps[0];
  const activeNode = useMemo(
    () => spec.nodes.find((n) => n.id === activeNodeId) ?? spec.nodes[0],
    [spec.nodes, activeNodeId]
  );
  const hotSet = useMemo(() => new Set(scenario.focusNodeIds), [scenario.focusNodeIds]);

  function selectNode(id: string) {
    setPlaying(false);
    setActiveNodeId(id);
    const matchingStep = scenario.steps.findIndex((s) => s.nodeId === id);
    if (matchingStep >= 0) setStepIdx(matchingStep);
  }

  function selectScenario(id: string) {
    const found = spec.scenarios.find((s) => s.id === id);
    setScenarioId(id);
    setStepIdx(0);
    setPlaying(true);
    if (found?.steps[0]) setActiveNodeId(found.steps[0].nodeId);
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({ x: e.clientX - rect.left, y: e.clientY - rect.top, inside: true });
  }

  return (
    <div className="mt-8 space-y-5">
      {/* Top Scenario Switcher & Play/Pause */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {spec.scenarios.map((sc) => {
            const isActive = sc.id === scenario.id;
            return (
              <button
                key={sc.id}
                type="button"
                onMouseEnter={() => selectScenario(sc.id)}
                onClick={() => selectScenario(sc.id)}
                className={`t-press h-9 border px-4 font-mono text-[11px] uppercase tracking-wider ${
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

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className={`t-press inline-flex h-9 items-center gap-1.5 border px-3 font-mono text-[11px] ${
              isMint
                ? "border-[#0d221a]/40 text-[#0d221a] hover:border-[#0d221a]"
                : "border-[#303236] text-[#afb1b6] hover:border-[#494b50] hover:text-white"
            }`}
          >
            {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            {playing ? "Live signal" : "Paused"}
          </button>
          <span
            className={`hidden font-mono text-[11px] sm:inline ${
              isMint ? "text-[#2b3b34]" : "text-[#797d86]"
            }`}
          >
            {spec.fileRef}
          </span>
        </div>
      </div>

      {/* Authentic n8n Dotted Canvas with Real Exported [x, y] Coordinates */}
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setSpot((p) => ({ ...p, inside: false }))}
        className={`relative overflow-x-auto border ${
          isMint
            ? "border-[#797d86]/50 bg-[#141517] df-canvas-dots"
            : "border-[#242628] bg-[#141517] df-canvas-dots"
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            opacity: spot.inside ? 1 : 0,
            background: `radial-gradient(320px circle at ${spot.x}px ${spot.y}px, rgba(0, 229, 153, 0.12), transparent 70%)`,
          }}
        />

        <div
          ref={canvasRef}
          className="relative z-10"
          style={{
            width: `${layout.width}px`,
            height: `${layout.height}px`,
          }}
        >
          {/* Optional sub-workflow label (e.g. Error Handler / ClickUp Template) */}
          {layout.groupPos.map((g) => (
            <div
              key={g.text}
              className="absolute border-t border-dashed border-[#303236] pt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#797d86]"
              style={{
                left: `${g.left}px`,
                top: `${g.top}px`,
                width: `${Math.max(420, layout.width - g.left - PAD_X)}px`,
              }}
            >
              {g.text}
            </div>
          ))}

          {/* SVG Bezier Wires Overlay measured from real n8n port dot centers */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
            viewBox={`0 0 ${layout.width} ${layout.height}`}
          >
            {wires.map(({ key, edge, d, lx, ly, portLabel }) => {
              const isActive = hotSet.has(edge.from) && hotSet.has(edge.to);
              const activeStroke =
                edge.fromPort === "false" && scenario.accent === "#f43f5e"
                  ? "#f43f5e"
                  : scenario.accent;

              return (
                <g key={key}>
                  {/* Structural n8n wire (always visible) */}
                  <path
                    d={d}
                    fill="none"
                    stroke={edge.fromPort === "false" ? "#4b4d52" : "#5a5d64"}
                    strokeWidth="2"
                    strokeDasharray={edge.dashed ? "5 4" : undefined}
                  />

                  {/* Active glowing signal wire */}
                  {isActive && (
                    <>
                      <path
                        d={d}
                        fill="none"
                        stroke={activeStroke}
                        strokeWidth="2.4"
                        strokeDasharray={edge.dashed ? "6 4" : undefined}
                        style={{ filter: `drop-shadow(0 0 5px ${activeStroke}88)` }}
                      />
                      <path
                        d={d}
                        fill="none"
                        stroke="#e4f1eb"
                        strokeWidth="1.8"
                        className="df-lightning-path"
                      />
                    </>
                  )}

                  {/* Tiny n8n true / false label directly on the wire */}
                  {portLabel && (
                    <g>
                      <rect
                        x={lx - 18}
                        y={ly - 8}
                        width={36}
                        height={15}
                        rx={3}
                        fill="#141517"
                      />
                      <text
                        x={lx}
                        y={ly + 3}
                        textAnchor="middle"
                        fill={
                          isActive
                            ? activeStroke
                            : edge.fromPort === "false"
                            ? "#797d86"
                            : "#94979e"
                        }
                        fontSize="10"
                        fontFamily="var(--font-mono), monospace"
                      >
                        {portLabel}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}
          </svg>

          {spec.nodes.map((node) => {
            const p = layout.posMap.get(node.id) ?? { left: PAD_X, top: PAD_Y };
            return (
              <N8nNodeTile
                key={node.id}
                node={node}
                left={p.left}
                top={p.top}
                isHot={hotSet.has(node.id)}
                isSelected={activeNode.id === node.id}
                isLiveStep={liveStep?.nodeId === node.id}
                accent={scenario.accent}
                onSelect={() => selectNode(node.id)}
              />
            );
          })}
        </div>
      </div>

      {/* Bottom Split: Live Animated Email/Execution Feed (7 cols) + Selected Node Inspector (5 cols) */}
      <div className="grid gap-4 lg:grid-cols-12">
        {/* Live Email / Execution Simulator */}
        <div className="flex flex-col border border-[#242628] bg-[#000000] lg:col-span-7">
          <div className="flex items-center justify-between border-b border-[#242628] bg-[#303236] px-4 py-2">
            <span className="font-mono text-[11px] text-white">live_execution_feed.log</span>
            <span className="font-mono text-[10px]" style={{ color: scenario.accent }}>
              {scenario.incomingTitle}
            </span>
          </div>

          <div className="space-y-4 p-5">
            <div className="border border-[#242628] bg-[#0c0d0d] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-mono text-white">{scenario.incomingSender}</span>
                <span className="font-mono text-[10px] text-[#797d86]">
                  100% synthetic payload
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#afb1b6]">
                {scenario.incomingBody}
              </p>
            </div>

            <div className="space-y-2">
              {scenario.steps.map((step, idx) => {
                const current = idx === stepIdx;
                const done = idx < stepIdx;
                return (
                  <button
                    key={`${step.nodeId}-${idx}`}
                    type="button"
                    onClick={() => selectNode(step.nodeId)}
                    onMouseEnter={() => selectNode(step.nodeId)}
                    className={`t-row flex w-full items-center justify-between gap-3 border px-3.5 py-2.5 text-left ${
                      current
                        ? "border-[#00e599] bg-[#0d221a]/70"
                        : done
                        ? "border-[#242628] bg-[#0c0d0d]"
                        : "border-[#18191b] bg-[#000000] opacity-55"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className="flex h-6 w-6 shrink-0 items-center justify-center border border-[#242628] bg-[#000000]"
                        style={{ color: current ? scenario.accent : "#afb1b6" }}
                      >
                        <ServiceIcon brand={step.brand} className="h-3.5 w-3.5" />
                      </span>
                      <span className="truncate text-xs font-medium text-white">{step.detail}</span>
                    </div>
                    <span
                      className="shrink-0 font-mono text-[10px] uppercase tracking-wider"
                      style={{ color: current || done ? scenario.accent : "#61646b" }}
                    >
                      {step.status}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between border-t border-[#18191b] pt-3 font-mono text-xs">
              <span className="text-[#94979e]">Outcome:</span>
              <span style={{ color: scenario.accent }}>{scenario.finalVerdict}</span>
            </div>
          </div>
        </div>

        {/* Selected Node Rule + JSON Inspector */}
        <div className="flex flex-col border border-[#242628] bg-[#000000] lg:col-span-5">
          <div className="flex items-center justify-between border-b border-[#242628] bg-[#303236] px-4 py-2">
            <span className="inline-flex items-center gap-2 truncate font-mono text-[11px] text-white">
              <ServiceIcon brand={activeNode.brand} className="h-3.5 w-3.5 text-[#00e599]" />
              {activeNode.label}
            </span>
            <span
              className="shrink-0 font-mono text-[10px] uppercase tracking-wider"
              style={{ color: KIND_ACCENT[activeNode.kind] }}
            >
              {activeNode.kind}
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-between p-5">
            <div className="space-y-2">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#797d86]">
                {activeNode.sourceFile}
              </p>
              <p className="text-sm leading-relaxed text-[#afb1b6]">{activeNode.rule}</p>
            </div>

            <pre className="mt-5 overflow-x-auto border border-[#242628] bg-[#0c0d0d] p-4 font-mono text-xs leading-relaxed text-[#cae6dc]">
              <code>{activeNode.sampleJson}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
