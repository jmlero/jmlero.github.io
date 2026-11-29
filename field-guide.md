---
title: Field Guide
label: Field Guide · v1
heading: Agent Platform Engineering Field Guide.
subtitle: A practical, vendor-neutral reference for teams running AI agents and software factories in production, on Kubernetes they own.
permalink: /field-guide/
description: Practical field guide to Agent Platform Engineering: pillars, Kubernetes reference stack, deployment paths and production readiness checklist.
---

<div class="guide-layout">
<aside class="card guide-toc" aria-label="Guide sections">
    <p class="facts-title">In this guide</p>
    <ol>
        <li><a href="#why-a-platform">01 · Why a platform</a></li>
        <li><a href="#three-pillars">02 · Run, Govern, Trust</a></li>
        <li><a href="#reference-stack">03 · Kubernetes reference stack</a></li>
        <li><a href="#deployment-paths">04 · Two deployment paths</a></li>
        <li><a href="#readiness-checklist">05 · Production checklist</a></li>
        <li><a href="#roadmap">06 · Living guide roadmap</a></li>
    </ol>
    <p class="guide-note">Built from hands-on platform work and open-source components. Updated as patterns prove themselves in production.</p>
</aside>

<div class="guide-content">

<section id="why-a-platform" class="guide-section">
    <p class="eyebrow">01 · Concept</p>
    <h2>Your software factory will change. The platform will remain.</h2>
    <p>Everyone is building AI agents and software factories today. Models, agent harnesses and coding frameworks shift every few months. Rebuilding security, sandboxing, budgets and tracing for every new framework does not scale.</p>
    <p><strong>Agent Platform Engineering</strong> separates the two layers. Teams bring whichever agents or software factories fit their work. The platform underneath provides the durable foundation they run on: isolated compute, governed access to models and tools, hard cost limits and verifiable evidence.</p>
    <blockquote>Agents and software factories build the software. Build the thing that runs the thing.</blockquote>
</section>

<section id="three-pillars" class="guide-section">
    <p class="eyebrow">02 · Architecture</p>
    <h2>Three pillars: Run, Govern, Trust</h2>
    <p>An agent is not a normal microservice. It decides what to do next, calls external tools, spends tokens and can mutate live systems. Platform engineering for agents organizes around three concerns:</p>
    <div class="guide-cards">
        <article class="card pillar">
            <p class="pillar-index">01</p>
            <h3>Run</h3>
            <p class="pillar-summary">Where any agent or software factory executes.</p>
            <ul>
                <li>Isolated sandboxes for untrusted code and tool calls</li>
                <li>Standard gateways for models, MCP tools and agent-to-agent protocols</li>
                <li>Bring-your-own-agent packaging with clear runtime contracts</li>
                <li>Disposable compute backed by durable workflow state</li>
            </ul>
        </article>
        <article class="card pillar">
            <p class="pillar-index">02</p>
            <h3>Govern</h3>
            <p class="pillar-summary">Who the agent is, what it can touch and how much it can spend.</p>
            <ul>
                <li>Explicit workload identity instead of shared human credentials</li>
                <li>Secrets injected at the boundary so the agent never holds raw keys</li>
                <li>Hard budgets on time, tokens and retries per task and team</li>
                <li>Admission and network policies enforced by Kubernetes itself</li>
            </ul>
        </article>
        <article class="card pillar">
            <p class="pillar-index">03</p>
            <h3>Trust</h3>
            <p class="pillar-summary">A result counts only with proof.</p>
            <ul>
                <li>Deterministic checks before any output is accepted</li>
                <li>End-to-end OpenTelemetry traces across turns, tools and model calls</li>
                <li>Behavioral evals when prompts, skills or models change</li>
                <li>Explicit human decision checkpoints for risky actions</li>
            </ul>
        </article>
    </div>
</section>

<section id="reference-stack" class="guide-section">
    <p class="eyebrow">03 · Stack</p>
    <h2>Reference stack on Kubernetes</h2>
    <p>You do not need a proprietary black box to build an agent platform. The cloud-native ecosystem already covers most layers. Below is a clean separation of concerns using open-source components, grounded in the reference stack I build in <a href="https://github.com/jmlero/the-platform" target="_blank" rel="noopener">the-platform</a>:</p>
    <div class="table-wrap">
        <table class="guide-table">
            <thead>
                <tr>
                    <th>Layer</th>
                    <th>Responsibility</th>
                    <th>Example building blocks</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td><strong>Control plane</strong></td>
                    <td>Projects, workloads, runs, budgets, leases, human decisions and evidence journal</td>
                    <td>Kubernetes CRDs + custom controller / API</td>
                </tr>
                <tr>
                    <td><strong>Agent runtime</strong></td>
                    <td>Declarative agent definitions, lifecycle and A2A / MCP wiring</td>
                    <td>kagent (CNCF) or any A2A-compatible container</td>
                </tr>
                <tr>
                    <td><strong>Sandboxing &amp; egress</strong></td>
                    <td>Kernel-level isolation; egress proxy injects API keys so agents never hold secrets</td>
                    <td>gVisor (runsc) + controlled egress proxy</td>
                </tr>
                <tr>
                    <td><strong>Model &amp; tool gateway</strong></td>
                    <td>Single choke point for LLM routing, rate limits, auth and MCP tool access</td>
                    <td>agentgateway + kgateway (Gateway API)</td>
                </tr>
                <tr>
                    <td><strong>Policy &amp; network</strong></td>
                    <td>Block unpinned images or privileged pods; default-deny network policies</td>
                    <td>Kyverno + Calico (or Cilium)</td>
                </tr>
                <tr>
                    <td><strong>Observability</strong></td>
                    <td>Distributed traces, latency, token spend and audit trails per run</td>
                    <td>OpenTelemetry Collector + Jaeger / Tempo</td>
                </tr>
            </tbody>
        </table>
    </div>
</section>

<section id="deployment-paths" class="guide-section">
    <p class="eyebrow">04 · Strategy</p>
    <h2>Two deployment paths</h2>
    <p>The right starting point depends on how many teams rely on the platform and how much control you need:</p>
    <div class="guide-two">
        <article class="card">
            <p class="talk-status">Path 1 · Fast experiments</p>
            <h3>Managed cloud</h3>
            <p>Use managed runtimes and policy services (for example AWS Bedrock AgentCore, Strands and Cedar) when you want a single team to validate an agent workflow in days without running cluster infrastructure.</p>
        </article>
        <article class="card">
            <p class="talk-status is-delivered">Path 2 · Company-owned platform</p>
            <h3>Kubernetes you own</h3>
            <p>Move to a Kubernetes-based agent platform when multiple teams depend on agents in production. You own the control plane, avoid single-vendor lock-in and run the same platform on any cloud or on-premises.</p>
        </article>
    </div>
</section>

<section id="readiness-checklist" class="guide-section">
    <p class="eyebrow">05 · Assessment</p>
    <h2>Production readiness checklist</h2>
    <p>Before calling an agent setup production-ready, a platform team should be able to answer <strong>yes</strong> to these ten questions:</p>
    <ol class="checklist">
        <li><strong>No raw secrets in the sandbox:</strong> If the agent is prompt-injected, can it read or exfiltrate model or repository keys?</li>
        <li><strong>Kernel-level isolation:</strong> Does code generated by an agent execute inside a hardened sandbox rather than a standard shared container?</li>
        <li><strong>Default-deny egress:</strong> Can the agent reach only explicitly allowed gateways, APIs and repositories?</li>
        <li><strong>Hard budgets:</strong> Does every run have enforced limits on wall-clock time, token spend and retries?</li>
        <li><strong>Pinned supply chain:</strong> Are agent images pinned by digest and admitted only through policy checks?</li>
        <li><strong>Single model and tool gateway:</strong> Do all LLM and MCP calls pass through one observable, rate-limited gateway?</li>
        <li><strong>End-to-end traces:</strong> Can you reconstruct every prompt, tool call, latency and cost for a single run?</li>
        <li><strong>Deterministic gates:</strong> Must every code or config change pass automated checks before merge or deployment?</li>
        <li><strong>Versioned context and evals:</strong> Are instructions, skills and prompts versioned and tested when changed?</li>
        <li><strong>Explicit human accountability:</strong> Is it clear which actions run autonomously and which require a recorded human decision?</li>
    </ol>
</section>

<section id="roadmap" class="guide-section">
    <p class="eyebrow">06 · Living guide</p>
    <h2>Next chapters</h2>
    <p>This page is v1 of an ongoing field guide. Planned deep dives:</p>
    <ul class="roadmap-list">
        <li><span class="tag">Planned</span> <strong>Sandboxing and secret isolation:</strong> gVisor, egress proxies and keeping keys out of agent pods.</li>
        <li><span class="tag">Planned</span> <strong>Model and MCP gateways:</strong> centralizing auth, routing, quotas and tool discovery.</li>
        <li><span class="tag">Planned</span> <strong>Policy and budget control:</strong> Kyverno, network policies and stopping runaway loops.</li>
        <li><span class="tag">Planned</span> <strong>Evals, traces and evidence:</strong> making agent output verifiable before it reaches production.</li>
    </ul>
</section>

<div class="cta">
    <h2>Building an agent platform?</h2>
    <p>Want to compare architectures, review your stack or bring this topic to your team?</p>
    <div class="actions">
        <a href="/blog/agent-platform-engineering/" class="btn btn-light">Read the anchor article</a>
        <a href="/connect/" class="btn btn-ghost">Get in touch</a>
    </div>
</div>

</div>
</div>
