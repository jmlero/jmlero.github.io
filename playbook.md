---
title: Playbook
label: Agent Platform Playbook · v1
heading: The platform where your software factories run.
subtitle: Everyone is building software factories. Factories change every few months. The Kubernetes agent platform underneath remains. Build the thing that runs the thing.
permalink: /playbook/
description: Visual overview of Agent Platform Engineering: interactive layered architecture, zero raw keys boundary, deployment paths and production non-negotiables.
---

<link rel="stylesheet" href="/css/playbook.css">

<div class="pb-page" markdown="0">

<section class="pb-section" aria-label="Interactive Agent Platform Architecture">
<div class="pb-workbench">
<div class="pb-toolbar">
<div class="pb-filters" role="group" aria-label="Filter layers by pillar">
<span class="pb-filter-label">Pillar</span>
<button class="pb-pill" type="button" data-pillar="all" aria-pressed="true">All</button>
<button class="pb-pill" type="button" data-pillar="run" aria-pressed="false"><span class="pb-pill-dot" aria-hidden="true"></span>Run</button>
<button class="pb-pill" type="button" data-pillar="govern" aria-pressed="false"><span class="pb-pill-dot" aria-hidden="true"></span>Govern</button>
<button class="pb-pill" type="button" data-pillar="trust" aria-pressed="false"><span class="pb-pill-dot" aria-hidden="true"></span>Trust</button>
</div>
<div class="pb-sim-controls">
<button class="pb-btn-trace" id="pb-trace-btn" type="button">
<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4 2.5v11l9-5.5-9-5.5Z"/></svg>
<span id="pb-trace-btn-label">Trace a run</span>
</button>
<button class="pb-btn-ghost" id="pb-trace-prev" type="button" hidden aria-label="Previous trace step">&larr; Prev</button>
<button class="pb-btn-ghost" id="pb-trace-next" type="button" hidden aria-label="Next trace step">Next &rarr;</button>
<button class="pb-btn-ghost" id="pb-trace-reset" type="button" hidden>Reset</button>
</div>
</div>
<div class="pb-hero-grid">
<div class="pb-stage-shell">
<div class="pb-stage-head">
<span class="pb-stage-kicker">The Agent Platform</span>
<span class="pb-stage-thesis">Build the thing that runs the thing</span>
</div>
<div class="pb-stage-canvas">
<svg class="pb-arch-svg" id="pb-arch-svg" viewBox="0 0 720 648" role="img" aria-label="Interactive isometric architecture diagram showing swappable software factories on top, six Agent Platform layers in the middle, and Kubernetes you own at the bottom.">
<defs>
<linearGradient id="pb-hybrid-grad" x1="0" y1="0" x2="1" y2="0">
<stop offset="0%" stop-color="var(--pb-run-soft)"/>
<stop offset="100%" stop-color="var(--pb-govern-soft)"/>
</linearGradient>
<marker id="pb-arrow-down" viewBox="0 0 10 10" refX="5" refY="7" markerWidth="6" markerHeight="6" orient="auto">
<path d="M 1 2 L 5 8 L 9 2" fill="none" stroke="var(--pb-wire)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
</marker>
</defs>
<rect class="iso-frame" x="146" y="138" width="318" height="378" rx="14"/>
<text class="iso-frame-label" x="158" y="154">Platform Core</text>
<line class="iso-wire-dash" x1="316" y1="106" x2="316" y2="152" marker-end="url(#pb-arrow-down)"/>
<rect class="pipe-label-bg" x="271" y="118" width="90" height="18" rx="9"/>
<text class="pipe-label-text" x="316" y="130" text-anchor="middle">A2A / HTTPS</text>
<g class="iso-node" data-layer="factories" tabindex="0" role="button" aria-label="Inspect Agents and Software Factories">
<rect class="tray-box" x="196" y="18" width="240" height="88" rx="12"/>
<rect class="tray-chip" x="206" y="30" width="106" height="28" rx="7"/>
<text class="tray-chip-text" x="259" y="48" text-anchor="middle">Claude Code</text>
<rect class="tray-chip" x="320" y="30" width="106" height="28" rx="7"/>
<text class="tray-chip-text" x="373" y="48" text-anchor="middle">Codex</text>
<rect class="tray-chip" x="206" y="66" width="106" height="28" rx="7"/>
<text class="tray-chip-text" x="259" y="84" text-anchor="middle">Custom A2A</text>
<rect class="tray-chip" x="320" y="66" width="106" height="28" rx="7"/>
<text class="tray-chip-text" x="373" y="84" text-anchor="middle">Any Factory</text>
<line class="iso-wire" x1="436" y1="62" x2="474" y2="62"/>
<rect class="callout-card" x="474" y="28" width="238" height="68" rx="10"/>
<rect class="tag-pill-muted" x="486" y="38" width="76" height="17" rx="8.5"/>
<text class="callout-tag tag-muted" x="524" y="50" text-anchor="middle">Swappable</text>
<text class="callout-title" x="486" y="72">Agents &amp; Factories</text>
<text class="callout-sub" x="486" y="88">Changes every few months</text>
</g>
<g class="iso-node" data-layer="kubernetes" tabindex="0" role="button" aria-label="Inspect Kubernetes You Own foundation">
<line class="iso-wire-dash" x1="316" y1="508" x2="316" y2="530"/>
<polygon class="base-top" points="316,528 454,568 316,608 178,568"/>
<polygon class="base-left" points="178,568 316,608 316,632 178,592"/>
<polygon class="base-right" points="316,608 454,568 454,592 316,632"/>
<line class="base-grid" x1="224" y1="555" x2="362" y2="595"/>
<line class="base-grid" x1="270" y1="542" x2="408" y2="582"/>
<line class="base-grid" x1="224" y1="581" x2="362" y2="541"/>
<line class="base-grid" x1="270" y1="594" x2="408" y2="554"/>
<text class="base-title" x="316" y="572" text-anchor="middle">Kubernetes You Own</text>
<line class="iso-wire" x1="454" y1="568" x2="474" y2="568"/>
<rect class="callout-card" x="474" y="534" width="238" height="68" rx="10"/>
<rect class="tag-pill-muted" x="486" y="544" width="64" height="17" rx="8.5"/>
<text class="callout-tag tag-muted" x="518" y="556" text-anchor="middle">Remains</text>
<text class="callout-title" x="486" y="578">Kubernetes You Own</text>
<text class="callout-sub" x="486" y="594">Any Cloud · On-Prem · GitOps</text>
</g>
<g class="iso-node" data-layer="observability" tabindex="0" role="button" aria-label="Inspect Observability and Proof layer">
<polygon class="slab-top" points="316,428 426,462 316,496 206,462"/>
<polygon class="slab-left" points="206,462 316,496 316,511 206,477"/>
<polygon class="slab-right" points="316,496 426,462 426,477 316,511"/>
<line class="slab-slit" x1="226" y1="471" x2="226" y2="479"/>
<line class="slab-slit" x1="236" y1="474" x2="236" y2="482"/>
<line class="slab-slit" x1="246" y1="477" x2="246" y2="485"/>
<line class="slab-slit" x1="256" y1="480" x2="256" y2="488"/>
<circle class="slab-led" cx="394" cy="479" r="2.6"/>
<circle class="slab-led" cx="406" cy="475" r="2.6"/>
<line class="iso-wire" x1="426" y1="462" x2="474" y2="462"/>
<rect class="callout-card" x="474" y="435" width="238" height="54" rx="9"/>
<text class="callout-title" x="486" y="456">Observability &amp; Proof</text>
<rect class="tag-pill-trust" x="650" y="443" width="52" height="17" rx="8.5"/>
<text class="callout-tag tag-trust" x="676" y="455" text-anchor="middle">Trust</text>
<text class="callout-sub" x="486" y="476">OTel, Jaeger, Checks &amp; Evals</text>
</g>
<g class="iso-node" data-layer="gateway" tabindex="0" role="button" aria-label="Inspect Model and MCP Gateway layer">
<polygon class="slab-top" points="316,342 426,376 316,410 206,376"/>
<polygon class="slab-left" points="206,376 316,410 316,425 206,391"/>
<polygon class="slab-right" points="316,410 426,376 426,391 316,425"/>
<line class="slab-slit" x1="226" y1="386" x2="226" y2="394"/>
<line class="slab-slit" x1="236" y1="389" x2="236" y2="397"/>
<line class="slab-slit" x1="246" y1="392" x2="246" y2="400"/>
<line class="slab-slit" x1="256" y1="395" x2="256" y2="403"/>
<circle class="slab-led" cx="394" cy="393" r="2.6"/>
<circle class="slab-led" cx="406" cy="389" r="2.6"/>
<line class="iso-wire" x1="426" y1="376" x2="474" y2="376"/>
<rect class="callout-card" x="474" y="349" width="238" height="54" rx="9"/>
<text class="callout-title" x="486" y="370">Model &amp; MCP Gateway</text>
<rect class="tag-pill-run" x="656" y="357" width="46" height="17" rx="8.5"/>
<text class="callout-tag tag-run" x="679" y="369" text-anchor="middle">Run</text>
<text class="callout-sub" x="486" y="390">agentgateway + kgateway</text>
</g>
<g class="iso-node" data-layer="sandboxes" tabindex="0" role="button" aria-label="Inspect gVisor Sandboxes and Egress Proxy layer">
<polygon class="slab-top" points="316,282 426,316 316,350 206,316"/>
<polygon class="slab-left" points="206,316 316,350 316,365 206,331"/>
<polygon class="slab-right" points="316,350 426,316 426,331 316,365"/>
<line class="slab-slit" x1="226" y1="326" x2="226" y2="334"/>
<line class="slab-slit" x1="236" y1="329" x2="236" y2="337"/>
<line class="slab-slit" x1="246" y1="332" x2="246" y2="340"/>
<line class="slab-slit" x1="256" y1="335" x2="256" y2="343"/>
<circle class="slab-led" cx="394" cy="333" r="2.6"/>
<circle class="slab-led" cx="406" cy="329" r="2.6"/>
<line class="iso-wire" x1="426" y1="316" x2="474" y2="316"/>
<rect class="callout-card" x="474" y="289" width="238" height="54" rx="9"/>
<text class="callout-title" x="486" y="310">Sandboxes + Proxy</text>
<rect fill="url(#pb-hybrid-grad)" x="634" y="297" width="68" height="17" rx="8.5"/>
<text class="callout-tag tag-run" x="668" y="309" text-anchor="middle">Run / Gov</text>
<text class="callout-sub" x="486" y="330">gVisor + egress proxy</text>
</g>
<g class="iso-node" data-layer="runtime" tabindex="0" role="button" aria-label="Inspect Agent Runtime layer">
<polygon class="slab-top" points="316,222 426,256 316,290 206,256"/>
<polygon class="slab-left" points="206,256 316,290 316,305 206,271"/>
<polygon class="slab-right" points="316,290 426,256 426,271 316,305"/>
<line class="slab-slit" x1="226" y1="266" x2="226" y2="274"/>
<line class="slab-slit" x1="236" y1="269" x2="236" y2="277"/>
<line class="slab-slit" x1="246" y1="272" x2="246" y2="280"/>
<line class="slab-slit" x1="256" y1="275" x2="256" y2="283"/>
<circle class="slab-led" cx="394" cy="273" r="2.6"/>
<circle class="slab-led" cx="406" cy="269" r="2.6"/>
<line class="iso-wire" x1="426" y1="256" x2="474" y2="256"/>
<rect class="callout-card" x="474" y="229" width="238" height="54" rx="9"/>
<text class="callout-title" x="486" y="250">Agent Runtime</text>
<rect class="tag-pill-run" x="656" y="237" width="46" height="17" rx="8.5"/>
<text class="callout-tag tag-run" x="679" y="249" text-anchor="middle">Run</text>
<text class="callout-sub" x="486" y="270">kagent, A2A</text>
</g>
<g class="iso-node" data-layer="control" tabindex="0" role="button" aria-label="Inspect Control Plane layer">
<polygon class="slab-top" points="316,162 426,196 316,230 206,196"/>
<polygon class="slab-left" points="206,196 316,230 316,245 206,211"/>
<polygon class="slab-right" points="316,230 426,196 426,211 316,245"/>
<line class="slab-slit" x1="226" y1="206" x2="226" y2="214"/>
<line class="slab-slit" x1="236" y1="209" x2="236" y2="217"/>
<line class="slab-slit" x1="246" y1="212" x2="246" y2="220"/>
<line class="slab-slit" x1="256" y1="215" x2="256" y2="223"/>
<circle class="slab-led" cx="394" cy="213" r="2.6"/>
<circle class="slab-led" cx="406" cy="209" r="2.6"/>
<line class="iso-wire" x1="426" y1="196" x2="474" y2="196"/>
<rect class="callout-card" x="474" y="169" width="238" height="54" rx="9"/>
<text class="callout-title" x="486" y="190">Control Plane</text>
<rect class="tag-pill-govern" x="642" y="177" width="60" height="17" rx="8.5"/>
<text class="callout-tag tag-govern" x="672" y="189" text-anchor="middle">Govern</text>
<text class="callout-sub" x="486" y="210">Budgets, leases, runs, decisions</text>
</g>
<g class="iso-node" data-layer="policy" tabindex="0" role="button" aria-label="Inspect Policy and Network guardrail pillar">
<line class="iso-wire" x1="182" y1="196" x2="206" y2="196"/>
<line class="iso-wire" x1="182" y1="256" x2="206" y2="256"/>
<line class="iso-wire" x1="182" y1="316" x2="206" y2="316"/>
<line class="iso-wire" x1="182" y1="376" x2="206" y2="376"/>
<line class="iso-wire" x1="182" y1="462" x2="206" y2="462"/>
<polygon class="slab-top" points="169,170 182,178 169,186 156,178"/>
<polygon class="slab-left" points="156,178 169,186 169,482 156,474"/>
<polygon class="slab-right" points="169,186 182,178 182,474 169,482"/>
<circle class="slab-led" cx="175" cy="196" r="2.2"/>
<circle class="slab-led" cx="175" cy="256" r="2.2"/>
<circle class="slab-led" cx="175" cy="316" r="2.2"/>
<circle class="slab-led" cx="175" cy="376" r="2.2"/>
<line class="iso-wire" x1="140" y1="312" x2="156" y2="312"/>
<rect class="callout-card" x="6" y="270" width="134" height="84" rx="9"/>
<rect class="tag-pill-govern" x="16" y="280" width="60" height="17" rx="8.5"/>
<text class="callout-tag tag-govern" x="46" y="292" text-anchor="middle">Govern</text>
<text class="callout-title" x="16" y="315" style="font-size:13px">Policy &amp; Network</text>
<text class="callout-sub" x="16" y="331" style="font-size:10px">Kyverno + Calico</text>
<text class="callout-sub" x="16" y="344" style="font-size:10px">default-deny</text>
</g>
<g class="iso-node" data-layer="observability" tabindex="-1" aria-hidden="true">
<path class="iso-bus" d="M316 230 V462"/>
<circle class="iso-bus-node" cx="316" cy="230" r="3.4"/>
<circle class="iso-bus-node" cx="316" cy="290" r="3.4"/>
<circle class="iso-bus-node" cx="316" cy="350" r="3.4"/>
<circle class="iso-bus-node" cx="316" cy="410" r="3.4"/>
<circle class="iso-bus-node" cx="316" cy="462" r="3.8"/>
</g>
<g class="pb-trace-orb" id="pb-trace-orb" transform="translate(316, 86)">
<circle class="pb-trace-ring" r="10"/>
<circle class="pb-trace-halo" r="12"/>
<circle class="pb-trace-core" r="5.5"/>
</g>
</svg>
</div>
<div class="pb-trace-bar" aria-live="polite">
<div class="pb-trace-copy">
<span class="pb-trace-kicker" id="pb-trace-kicker">Ready · Interactive architecture</span>
<p class="pb-trace-text" id="pb-trace-text">Click or hover any layer to inspect it, or press Trace a run to follow a request end to end.</p>
</div>
<div class="pb-trace-dots" role="group" aria-label="Trace steps">
<button class="pb-step-dot" type="button" aria-label="Step 1: Factory request">1</button>
<button class="pb-step-dot" type="button" aria-label="Step 2: Control Plane budget check">2</button>
<button class="pb-step-dot" type="button" aria-label="Step 3: gVisor sandbox execution">3</button>
<button class="pb-step-dot" type="button" aria-label="Step 4: Egress proxy injects real key">4</button>
<button class="pb-step-dot" type="button" aria-label="Step 5: agentgateway routes LLM and MCP">5</button>
<button class="pb-step-dot" type="button" aria-label="Step 6: OpenTelemetry traces and checks verify proof">6</button>
<button class="pb-step-dot" type="button" aria-label="Step 7: Output or human Decision">7</button>
</div>
</div>
</div>
<aside class="pb-inspector" aria-label="Layer details">
<div class="pb-layer-nav" role="group" aria-label="Architecture layers">
<button class="pb-layer-btn" type="button" data-layer="factories" aria-pressed="false"><span>Agents &amp; Factories</span><span class="pb-layer-btn-meta"><span class="pb-badge">Swappable</span></span></button>
<button class="pb-layer-btn" type="button" data-layer="control" aria-pressed="true"><span>Control Plane</span><span class="pb-layer-btn-meta"><span class="pb-badge pb-badge-govern">Govern</span></span></button>
<button class="pb-layer-btn" type="button" data-layer="runtime" aria-pressed="false"><span>Agent Runtime</span><span class="pb-layer-btn-meta"><span class="pb-badge pb-badge-run">Run</span></span></button>
<button class="pb-layer-btn" type="button" data-layer="sandboxes" aria-pressed="false"><span>Sandboxes + Egress Proxy</span><span class="pb-layer-btn-meta"><span class="pb-badge pb-badge-hybrid">Run / Gov</span></span></button>
<button class="pb-layer-btn" type="button" data-layer="gateway" aria-pressed="false"><span>Model &amp; MCP Gateway</span><span class="pb-layer-btn-meta"><span class="pb-badge pb-badge-run">Run</span></span></button>
<button class="pb-layer-btn" type="button" data-layer="policy" aria-pressed="false"><span>Policy &amp; Network</span><span class="pb-layer-btn-meta"><span class="pb-badge pb-badge-govern">Govern</span></span></button>
<button class="pb-layer-btn" type="button" data-layer="observability" aria-pressed="false"><span>Observability &amp; Proof</span><span class="pb-layer-btn-meta"><span class="pb-badge pb-badge-trust">Trust</span></span></button>
<button class="pb-layer-btn" type="button" data-layer="kubernetes" aria-pressed="false"><span>Kubernetes You Own</span><span class="pb-layer-btn-meta"><span class="pb-badge">Remains</span></span></button>
</div>
<div class="pb-detail-card" id="pb-detail-card" aria-live="polite"></div>
</aside>
</div>
</div>
</section>

<section class="pb-section" id="zero-keys">
<div class="section-head">
<p class="eyebrow">Security boundary</p>
<h2>Zero raw keys inside the sandbox</h2>
<p class="pb-section-sub">Even a prompt-injected agent holds only a placeholder token. Real credentials never enter the sandbox.</p>
</div>
<div class="pb-boundary-card">
<div class="pb-boundary-head">
<div class="pb-boundary-legend">
<span class="pb-legend-item"><span class="pb-legend-swatch pb-swatch-plh"></span>Placeholder token</span>
<span class="pb-legend-item"><span class="pb-legend-swatch pb-swatch-real"></span>Real secret injected</span>
<span class="pb-legend-item"><span class="pb-legend-swatch pb-swatch-block"></span>Blocked egress</span>
</div>
<div class="pb-boundary-modes" role="group" aria-label="Traffic scenario">
<button class="pb-mode-btn" type="button" data-mode="allowed" aria-pressed="true">Allowed egress</button>
<button class="pb-mode-btn" type="button" data-mode="blocked" aria-pressed="false">Prompt-injected exfil</button>
</div>
</div>
<div class="pb-ks-wrap">
<svg class="pb-ks-svg" id="pb-ks-svg" viewBox="0 0 720 256" data-mode="allowed" role="img" aria-label="Horizontal flow showing an untrusted agent inside gVisor sending a placeholder key through Calico to the Egress Proxy, which injects the real secret from Kubernetes before reaching agentgateway and external LLMs.">
<rect class="ks-zone" x="10" y="24" width="178" height="154" rx="12"/>
<text class="ks-title" x="24" y="46">gVisor Sandbox</text>
<text class="ks-mono" x="24" y="62">User-space kernel</text>
<rect class="ks-box" x="24" y="76" width="150" height="86" rx="9"/>
<text class="ks-title" x="36" y="100">Untrusted Agent</text>
<text class="ks-mono" x="36" y="117">Codex / Custom A2A</text>
<rect class="ks-box" x="36" y="128" width="126" height="22" rx="6"/>
<text class="ks-key-plh" x="99" y="143" text-anchor="middle">key: plh_9f2a...</text>
<line class="ks-wall" x1="224" y1="28" x2="224" y2="103"/>
<line class="ks-wall" x1="224" y1="133" x2="224" y2="228"/>
<text class="ks-wall-label" x="224" y="18" text-anchor="middle">Calico Default-Deny</text>
<path class="ks-wire" id="ks-wire-1" d="M174 118 H264"/>
<path class="ks-wire-block" d="M160 162 L218 198"/>
<g class="ks-deny-badge">
<rect class="ks-box is-blocked" x="24" y="192" width="178" height="44" rx="8"/>
<text class="ks-deny-text" x="113" y="211" text-anchor="middle">BLOCKED · Egress denied</text>
<text class="ks-mono" x="113" y="226" text-anchor="middle">Direct IP unreachable</text>
</g>
<rect class="ks-box" id="ks-box-proxy" x="264" y="74" width="140" height="88" rx="9"/>
<text class="ks-title" x="278" y="99">Egress Proxy</text>
<text class="ks-mono" x="278" y="116">Swaps token in flight</text>
<rect class="ks-box" x="278" y="128" width="112" height="22" rx="6"/>
<text class="ks-key-real" x="334" y="143" text-anchor="middle">injects sk-live</text>
<path class="ks-wire-secret" d="M334 188 V162"/>
<circle id="ks-secret-pulse" cx="334" cy="188" r="4" fill="var(--pb-govern)" opacity="0"/>
<rect class="ks-box is-secret" x="264" y="188" width="140" height="52" rx="9"/>
<text class="ks-title" x="334" y="211" text-anchor="middle">K8s Secret</text>
<text class="ks-mono" x="334" y="228" text-anchor="middle">Never mounts in pod</text>
<path class="ks-wire" id="ks-wire-2" d="M404 118 H458"/>
<rect class="ks-box" id="ks-box-gw" x="458" y="74" width="126" height="88" rx="9"/>
<text class="ks-title" x="470" y="99">agentgateway</text>
<text class="ks-mono" x="470" y="118">Budgets &amp; limits</text>
<text class="ks-mono" x="470" y="135">OTel spans</text>
<path class="ks-wire" id="ks-wire-3" d="M584 118 H614"/>
<rect class="ks-box" id="ks-box-llm" x="614" y="74" width="96" height="88" rx="9"/>
<text class="ks-title" x="662" y="99" text-anchor="middle">LLMs &amp; APIs</text>
<text class="ks-mono" x="662" y="119" text-anchor="middle">OpenAI</text>
<text class="ks-mono" x="662" y="134" text-anchor="middle">Anthropic</text>
<text class="ks-mono" x="662" y="149" text-anchor="middle">MCP Tools</text>
<g id="ks-packet" transform="translate(174, 118)" opacity="0">
<rect x="-34" y="-26" width="68" height="17" rx="5" fill="var(--surface)" stroke="var(--line)" stroke-width="1"/>
<text id="ks-packet-tag" x="0" y="-14" text-anchor="middle" style="font-family:var(--mono);font-size:9.5px;font-weight:600">plh_9f2a</text>
<circle id="ks-packet-dot" r="5.5" fill="var(--muted)" stroke="#ffffff" stroke-width="1.5"/>
</g>
</svg>
</div>
<div class="pb-ks-steps">
<div class="pb-ks-step"><strong>1. Placeholder only</strong><span>Sandbox reads dummy token</span></div>
<div class="pb-ks-step"><strong>2. Calico gate</strong><span>Only proxy path is open</span></div>
<div class="pb-ks-step"><strong>3. Secret swap</strong><span>Proxy injects K8s Secret</span></div>
<div class="pb-ks-step"><strong>4. Gateway out</strong><span>agentgateway enforces caps</span></div>
</div>
</div>
</section>

<section class="pb-section" id="paths">
<div class="section-head">
<p class="eyebrow">Two paths</p>
<h2>Start fast. Own what lasts.</h2>
</div>
<div class="pb-paths">
<article class="pb-path-card">
<div class="pb-path-top">
<div class="pb-path-eyebrow">
<span class="pb-badge">Path 01 · Experiments</span>
</div>
<h3>Managed Cloud</h3>
<p class="pb-path-sub">Single team · AWS Bedrock AgentCore, Strands, Cedar</p>
</div>
<div class="pb-meters">
<div class="pb-meter-row">
<span class="pb-meter-name">Time to first agent</span>
<span class="pb-meter-bars" aria-label="5 out of 5"><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i></span>
<span class="pb-meter-val">Minutes</span>
</div>
<div class="pb-meter-row">
<span class="pb-meter-name">Cluster ops needed</span>
<span class="pb-meter-bars" aria-label="1 out of 5"><i class="on"></i><i></i><i></i><i></i><i></i></span>
<span class="pb-meter-val">Minimal</span>
</div>
<div class="pb-meter-row">
<span class="pb-meter-name">Multi-team governance</span>
<span class="pb-meter-bars" aria-label="2 out of 5"><i class="on"></i><i class="on"></i><i></i><i></i><i></i></span>
<span class="pb-meter-val">Single team</span>
</div>
<div class="pb-meter-row">
<span class="pb-meter-name">Portability</span>
<span class="pb-meter-bars" aria-label="2 out of 5"><i class="on"></i><i class="on"></i><i></i><i></i><i></i></span>
<span class="pb-meter-val">AWS bound</span>
</div>
<div class="pb-meter-row">
<span class="pb-meter-name">Key &amp; spend ownership</span>
<span class="pb-meter-bars" aria-label="3 out of 5"><i class="on"></i><i class="on"></i><i class="on"></i><i></i><i></i></span>
<span class="pb-meter-val">Managed</span>
</div>
</div>
<p class="pb-path-foot">Best for: rapid single-team pilots on AWS</p>
</article>
<article class="pb-path-card pb-path-owned">
<div class="pb-path-top">
<div class="pb-path-eyebrow">
<span class="pb-badge pb-badge-run">Path 02 · Production</span>
<span class="pb-badge">Shared Platform</span>
</div>
<h3>Kubernetes You Own</h3>
<p class="pb-path-sub">Open CNCF stack · <a href="https://github.com/jmlero/the-platform" target="_blank" rel="noopener">the-platform</a></p>
</div>
<div class="pb-meters">
<div class="pb-meter-row">
<span class="pb-meter-name">Time to first agent</span>
<span class="pb-meter-bars" aria-label="3 out of 5"><i class="on"></i><i class="on"></i><i class="on"></i><i></i><i></i></span>
<span class="pb-meter-val">Golden path</span>
</div>
<div class="pb-meter-row">
<span class="pb-meter-name">Cluster ops needed</span>
<span class="pb-meter-bars" aria-label="3 out of 5"><i class="on"></i><i class="on"></i><i class="on"></i><i></i><i></i></span>
<span class="pb-meter-val">GitOps</span>
</div>
<div class="pb-meter-row">
<span class="pb-meter-name">Multi-team governance</span>
<span class="pb-meter-bars" aria-label="5 out of 5"><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i></span>
<span class="pb-meter-val">Org-wide</span>
</div>
<div class="pb-meter-row">
<span class="pb-meter-name">Portability</span>
<span class="pb-meter-bars" aria-label="5 out of 5"><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i></span>
<span class="pb-meter-val">Cloud + on-prem</span>
</div>
<div class="pb-meter-row">
<span class="pb-meter-name">Key &amp; spend ownership</span>
<span class="pb-meter-bars" aria-label="5 out of 5"><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i></span>
<span class="pb-meter-val">Full control</span>
</div>
</div>
<p class="pb-path-foot">Best for: multi-team production &amp; zero lock-in</p>
</article>
</div>
</section>

<section class="pb-section" id="non-negotiables">
<div class="section-head">
<p class="eyebrow">Production bar</p>
<h2>Six non-negotiables before production</h2>
</div>
<div class="pb-checks-grid">
<article class="pb-check-card">
<div class="pb-check-head">
<div class="pb-check-icon" aria-hidden="true">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 4v5c0 5-3.5 8.5-7 9-3.5-.5-7-4-7-9V7l7-4z"/><circle cx="10.5" cy="12" r="2"/><path d="M12.5 12h4v2"/></svg>
</div>
<span class="pb-check-num">01</span>
</div>
<h3>Zero raw keys</h3>
<p>Egress proxy swaps placeholders; sandboxes never hold secrets.</p>
</article>
<article class="pb-check-card">
<div class="pb-check-head">
<div class="pb-check-icon" aria-hidden="true">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l8 4.5v11L12 22l-8-4.5v-11L12 2z"/><path d="M12 7l4 2.3v5.4L12 17l-4-2.3V9.3L12 7z"/></svg>
</div>
<span class="pb-check-num">02</span>
</div>
<h3>Hard sandboxes</h3>
<p>Untrusted code runs in gVisor, isolated from nodes.</p>
</article>
<article class="pb-check-card">
<div class="pb-check-head">
<div class="pb-check-icon" aria-hidden="true">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15a8 8 0 0 1 16 0"/><path d="M12 15l4-5"/><circle cx="12" cy="15" r="1.5"/><path d="M5 19h14"/></svg>
</div>
<span class="pb-check-num">03</span>
</div>
<h3>Strict budgets</h3>
<p>Hard caps on time, tokens, retries and spend.</p>
</article>
<article class="pb-check-card">
<div class="pb-check-head">
<div class="pb-check-icon" aria-hidden="true">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h5l3 5-3 5H4"/><path d="M12 12h8"/><path d="M17 9l3 3-3 3"/></svg>
</div>
<span class="pb-check-num">04</span>
</div>
<h3>One gateway</h3>
<p>Every model and MCP call crosses one gateway.</p>
</article>
<article class="pb-check-card">
<div class="pb-check-head">
<div class="pb-check-icon" aria-hidden="true">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h7"/><path d="M7 12h10"/><path d="M10 18h10"/><circle cx="4" cy="12" r="1.5"/><circle cx="7" cy="18" r="1.5"/></svg>
</div>
<span class="pb-check-num">05</span>
</div>
<h3>Full traces</h3>
<p>Every prompt, tool call, latency and cost traced.</p>
</article>
<article class="pb-check-card">
<div class="pb-check-head">
<div class="pb-check-icon" aria-hidden="true">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.5 12.5l2.5 2.5 4.8-5.5"/></svg>
</div>
<span class="pb-check-num">06</span>
</div>
<h3>Proof and gates</h3>
<p>Automated evals plus human approvals before shipping.</p>
</article>
</div>
</section>

<section class="pb-section" id="roadmap">
<div class="section-head">
<p class="eyebrow">Coming next</p>
<h2>Deep-dive chapters</h2>
</div>
<div class="pb-roadmap-rail">
<div class="pb-road-node is-next">
<span class="pb-road-dot">01</span>
<div class="pb-road-card">
<span class="pb-road-status">Up next</span>
<h3>Sandboxing &amp; Secret Isolation</h3>
<span>gVisor, snapshots &amp; egress proxy</span>
</div>
</div>
<div class="pb-road-node">
<span class="pb-road-dot">02</span>
<div class="pb-road-card">
<span class="pb-road-status">Chapter 02</span>
<h3>Model &amp; MCP Gateways</h3>
<span>agentgateway, kgateway &amp; routing</span>
</div>
</div>
<div class="pb-road-node">
<span class="pb-road-dot">03</span>
<div class="pb-road-card">
<span class="pb-road-status">Chapter 03</span>
<h3>Policy, Network &amp; Budgets</h3>
<span>Kyverno, Calico &amp; hard leases</span>
</div>
</div>
<div class="pb-road-node">
<span class="pb-road-dot">04</span>
<div class="pb-road-card">
<span class="pb-road-status">Chapter 04</span>
<h3>Evals, Traces &amp; Evidence</h3>
<span>OpenTelemetry, Jaeger &amp; gates</span>
</div>
</div>
</div>
</section>

<div class="cta">
<h2>Want the full story?</h2>
<p>Read the long-form article or reach out to compare architectures.</p>
<div class="actions">
<a href="/blog/agent-platform-engineering/" class="btn btn-light">Read the article</a>
<a href="/connect/" class="btn btn-ghost">Get in touch</a>
</div>
</div>

</div>

<script src="/js/playbook.js" defer></script>
