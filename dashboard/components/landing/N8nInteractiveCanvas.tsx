"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { ServiceIcon } from "../BrandIcons";
import type { LevelWorkflowSpec, NodeKind, WorkflowNode } from "./workflow-graphs";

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

function ConnectorArrow({ active, accent }: { active: boolean; accent: string }) {
  return (
    <div className="hidden shrink-0 items-center lg:flex" aria-hidden="true">
      <svg viewBox="0 0 24 16" className="h-4 w-6">
        <line x1="0" y1="8" x2="18" y2="8" stroke="#303236" strokeWidth="1.5" />
        {active && (
          <line
            x1="0"
            y1="8"
            x2="18"
            y2="8"
            stroke={accent}
            strokeWidth="2.2"
            className="df-lightning-path"
            style={{ filter: `drop-shadow(0 0 5px ${accent})` }}
          />
        )}
        <path
          d="M15 4L21 8L15 12"
          fill="none"
          stroke={active ? accent : "#494b50"}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function NodeCard({
  node,
  isHot,
  isSelected,
  isLiveStep,
  accent,
  onSelect,
}: {
  node: WorkflowNode;
  isHot: boolean;
  isSelected: boolean;
  isLiveStep: boolean;
  accent: string;
  onSelect: () => void;
}) {
  const kindColor = KIND_ACCENT[node.kind];

  return (
    <button
      type="button"
      onMouseEnter={onSelect}
      onFocus={onSelect}
      onClick={onSelect}
      className={`t-press relative flex min-h-[80px] min-w-0 flex-1 items-center gap-2.5 border px-3 py-2.5 text-left transition-colors ${
        isSelected
          ? "border-white bg-[#18191b]"
          : isHot
          ? "border-[#39a57d] bg-[#0c0d0d]"
          : "border-[#242628] bg-[#070809] opacity-55 hover:opacity-100"
      }`}
      style={{
        borderLeftWidth: "3px",
        borderLeftColor: isLiveStep || isSelected ? accent : kindColor,
        boxShadow: isLiveStep ? `0 0 20px ${accent}22` : undefined,
      }}
    >
      <span
        className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#242628] bg-[#000000]"
        style={{ color: kindColor }}
      >
        <ServiceIcon brand={node.brand} className="h-4 w-4" />
      </span>

      <div className="min-w-0 flex-1">
        <p className="truncate text-[13px] font-semibold tracking-tight text-white">
          {node.label}
        </p>
        <p className="mt-0.5 truncate font-mono text-[11px] text-[#94979e]">{node.subtitle}</p>
      </div>

      {isLiveStep && (
        <span
          className="h-2 w-2 shrink-0 rounded-full df-pulse-dot"
          style={{ backgroundColor: accent }}
        />
      )}
    </button>
  );
}

export function N8nInteractiveCanvas({
  spec,
  theme = "dark",
}: {
  spec: LevelWorkflowSpec;
  theme?: "dark" | "mint";
}) {
  const [scenarioId, setScenarioId] = useState<string>(spec.scenarios[0].id);
  const [activeNodeId, setActiveNodeId] = useState<string>(spec.defaultNodeId);
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [playing, setPlaying] = useState<boolean>(true);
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

  // Auto-advance live signal across the scenario steps
  useEffect(() => {
    if (!playing) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setStepIdx((prev) => (prev + 1) % scenario.steps.length);
    }, 1800);
    return () => window.clearInterval(timer);
  }, [playing, scenario]);

  const liveStep = scenario.steps[stepIdx] ?? scenario.steps[0];
  const mainNodes = useMemo(() => spec.nodes.filter((n) => n.row === "main"), [spec.nodes]);
  const branchNodes = useMemo(() => spec.nodes.filter((n) => n.row === "branch"), [spec.nodes]);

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

      {/* Full-Width Crisp HTML/CSS n8n Node Flow Canvas */}
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setSpot((p) => ({ ...p, inside: false }))}
        className={`relative overflow-x-auto border p-5 md:p-7 ${
          isMint
            ? "border-[#797d86]/50 bg-[#0d221a] df-canvas-dots"
            : "border-[#242628] bg-[#000000] df-canvas-dots"
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            opacity: spot.inside ? 1 : 0,
            background: `radial-gradient(320px circle at ${spot.x}px ${spot.y}px, rgba(0, 229, 153, 0.14), transparent 70%)`,
          }}
        />

        <div className="relative z-10 space-y-5">
          {/* Primary Row */}
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-0">
            {mainNodes.map((node, i) => {
              const next = mainNodes[i + 1];
              const edgeActive = next ? hotSet.has(node.id) && hotSet.has(next.id) : false;
              return (
                <div key={node.id} className="flex flex-1 items-center">
                  <NodeCard
                    node={node}
                    isHot={hotSet.has(node.id)}
                    isSelected={activeNode.id === node.id}
                    isLiveStep={liveStep?.nodeId === node.id}
                    accent={scenario.accent}
                    onSelect={() => selectNode(node.id)}
                  />
                  {next && <ConnectorArrow active={edgeActive} accent={scenario.accent} />}
                </div>
              );
            })}
          </div>

          {/* Branch / Error / Secondary Track */}
          {branchNodes.length > 0 && (
            <div className="border-t border-[#18191b] pt-5">
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#797d86]">
                Branch &amp; Error Handling Paths
              </p>
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-0">
                {branchNodes.map((node, i) => {
                  const next = branchNodes[i + 1];
                  const sameChain =
                    next &&
                    node.sourceFile === next.sourceFile &&
                    hotSet.has(node.id) &&
                    hotSet.has(next.id);
                  return (
                    <div key={node.id} className="flex items-center lg:max-w-[260px] lg:flex-1">
                      <NodeCard
                        node={node}
                        isHot={hotSet.has(node.id)}
                        isSelected={activeNode.id === node.id}
                        isLiveStep={liveStep?.nodeId === node.id}
                        accent={scenario.accent}
                        onSelect={() => selectNode(node.id)}
                      />
                      {next && (
                        <div className="hidden lg:flex items-center">
                          {sameChain ? (
                            <ConnectorArrow active={true} accent={scenario.accent} />
                          ) : (
                            <div className="w-6" />
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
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

          <div className="p-5 space-y-4">
            {/* Incoming Email/Payload Card */}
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

            {/* Animated Step-by-Step Timeline */}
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
                    <div className="flex items-center gap-3 min-w-0">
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
