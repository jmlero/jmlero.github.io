---
title: Blueprint
label: Agent Platform Blueprint · v1
heading: The platform where your software factories run.
subtitle: A short visual overview of Agent Platform Engineering. Software factories change every few months. The Kubernetes platform underneath remains.
permalink: /blueprint/
description: Visual overview of Agent Platform Engineering: architecture stack, Run/Govern/Trust pillars, deployment paths and production checks.
---

<div class="bp">

<section class="bp-section">
    <div class="bp-diagram card" role="img" aria-label="Agent Platform Engineering layered architecture diagram: replaceable agents and software factories on top, Run Govern Trust platform layer in the middle, Kubernetes you own at the bottom.">
        <div class="bp-layer bp-layer-top">
            <div class="bp-layer-meta">
                <span class="bp-tag">Replaceable</span>
                <span class="bp-layer-note">Changes every few months</span>
            </div>
            <h3>Your Agents &amp; Software Factories</h3>
            <div class="bp-chips">
                <span>Coding Agents</span>
                <span>Software Factories</span>
                <span>Custom A2A Agents</span>
                <span>Any Model / Harness</span>
            </div>
        </div>

        <div class="bp-arrow" aria-hidden="true">
            <span>Bring your own agents</span>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 3v14m0 0l-5-5m5 5l5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </div>

        <div class="bp-layer bp-layer-core">
            <div class="bp-layer-meta">
                <span class="bp-tag bp-tag-accent">The Agent Platform</span>
                <span class="bp-layer-note">Build the thing that runs the thing</span>
            </div>
            <div class="bp-core-grid">
                <div class="bp-col">
                    <h4>01 · Run</h4>
                    <ul>
                        <li><strong>kagent</strong> · runtime</li>
                        <li><strong>gVisor</strong> · sandboxes</li>
                        <li><strong>agentgateway</strong> · models &amp; MCP</li>
                    </ul>
                </div>
                <div class="bp-col">
                    <h4>02 · Govern</h4>
                    <ul>
                        <li><strong>Control API</strong> · budgets &amp; leases</li>
                        <li><strong>Egress proxy</strong> · zero raw keys</li>
                        <li><strong>Kyverno + Calico</strong> · policy &amp; net</li>
                    </ul>
                </div>
                <div class="bp-col">
                    <h4>03 · Trust</h4>
                    <ul>
                        <li><strong>OpenTelemetry</strong> · full traces</li>
                        <li><strong>Checks &amp; evals</strong> · proof first</li>
                        <li><strong>Decisions</strong> · human gates</li>
                    </ul>
                </div>
            </div>
        </div>

        <div class="bp-layer bp-layer-base">
            <div class="bp-layer-meta">
                <span class="bp-tag">Durable Foundation</span>
                <span class="bp-layer-note">Remains</span>
            </div>
            <h3>Kubernetes You Own</h3>
            <div class="bp-chips">
                <span>Any Cloud</span>
                <span>On-Premises</span>
                <span>GitOps</span>
                <span>No Vendor Lock-In</span>
            </div>
        </div>
    </div>
</section>

<section class="bp-section">
    <div class="section-head">
        <p class="eyebrow">Two paths</p>
        <h2>Start fast. Own what lasts.</h2>
    </div>
    <div class="guide-two">
        <article class="card bp-path">
            <p class="talk-status">Path 1 · Experiments</p>
            <h3>Managed Cloud</h3>
            <p class="bp-path-sub">AWS Bedrock AgentCore, Strands, Cedar</p>
            <ul class="bp-list">
                <li>Fastest path for one team to validate</li>
                <li>Minimal cluster operations</li>
                <li>Best when already standardized on AWS</li>
            </ul>
        </article>
        <article class="card bp-path bp-path-accent">
            <p class="talk-status is-delivered">Path 2 · Shared Platform</p>
            <h3>Kubernetes You Own</h3>
            <p class="bp-path-sub">Open CNCF stack · <a href="https://github.com/jmlero/the-platform" target="_blank" rel="noopener">the-platform</a></p>
            <ul class="bp-list">
                <li>One platform for many teams and factories</li>
                <li>Full control over data, keys and spend</li>
                <li>Portable across clouds and on-premises</li>
            </ul>
        </article>
    </div>
</section>

<section class="bp-section">
    <div class="section-head">
        <p class="eyebrow">Production bar</p>
        <h2>Six non-negotiables before production</h2>
    </div>
    <div class="bp-checks">
        <div class="card bp-check">
            <span class="bp-num">01</span>
            <h3>Zero raw keys</h3>
            <p>Egress proxy injects secrets; sandboxes never hold tokens.</p>
        </div>
        <div class="card bp-check">
            <span class="bp-num">02</span>
            <h3>Hard sandboxes</h3>
            <p>Untrusted agent code runs in gVisor, not shared containers.</p>
        </div>
        <div class="card bp-check">
            <span class="bp-num">03</span>
            <h3>Strict budgets</h3>
            <p>Time, token and retry caps enforced per run and team.</p>
        </div>
        <div class="card bp-check">
            <span class="bp-num">04</span>
            <h3>One gateway</h3>
            <p>All model and MCP calls flow through one controlled choke point.</p>
        </div>
        <div class="card bp-check">
            <span class="bp-num">05</span>
            <h3>Full traces</h3>
            <p>Every prompt, tool call, latency and cost recorded end to end.</p>
        </div>
        <div class="card bp-check">
            <span class="bp-num">06</span>
            <h3>Proof &amp; gates</h3>
            <p>Automated checks plus recorded human approval where risk is high.</p>
        </div>
    </div>
</section>

<section class="bp-section">
    <div class="section-head">
        <p class="eyebrow">Coming next</p>
        <h2>Deep-dive chapters</h2>
    </div>
    <div class="bp-roadmap">
        <div class="bp-road-item"><span class="tag">01</span> <strong>Sandboxing &amp; Secret Isolation</strong></div>
        <div class="bp-road-item"><span class="tag">02</span> <strong>Model &amp; MCP Gateways</strong></div>
        <div class="bp-road-item"><span class="tag">03</span> <strong>Policy, Network &amp; Budgets</strong></div>
        <div class="bp-road-item"><span class="tag">04</span> <strong>Evals, Traces &amp; Evidence</strong></div>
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
