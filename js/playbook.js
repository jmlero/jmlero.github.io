/* josemolero.me · Agent Platform Playbook Interactivity */

(() => {
  'use strict';

  const LAYERS = {
    factories: {
      id: 'factories',
      name: 'Agents & Software Factories',
      pillar: 'swappable',
      pillars: [],
      badge: 'Swappable',
      badgeClass: 'pb-badge',
      note: 'Changes every few months',
      job: 'Bring coding agents, software factories or custom A2A harnesses to one shared platform.',
      stack: ['Claude Code', 'Codex', 'Custom A2A', 'Any Factory'],
      why: 'Agent harnesses evolve every quarter. Decoupling factories from infrastructure prevents costly rewrites.'
    },
    control: {
      id: 'control',
      name: 'Control Plane',
      pillar: 'govern',
      pillars: ['govern'],
      badge: 'Govern',
      badgeClass: 'pb-badge pb-badge-govern',
      note: 'Budgets, leases, runs, decisions',
      job: 'Accepts work, enforces time and token budgets, issues leases and gates human approvals.',
      stack: ['Control API', 'Leases & Budgets', 'Decisions', 'Event Journal'],
      why: 'An agent never runs unbounded or approves its own high-risk changes.'
    },
    runtime: {
      id: 'runtime',
      name: 'Agent Runtime',
      pillar: 'run',
      pillars: ['run'],
      badge: 'Run',
      badgeClass: 'pb-badge pb-badge-run',
      note: 'kagent, A2A',
      job: 'Turns container images into managed A2A agents with uniform lifecycle and identity.',
      stack: ['kagent', 'A2A Protocol', 'Harness', 'AgentTemplate'],
      why: 'Every team ships agents through one repeatable Kubernetes-native contract.'
    },
    sandboxes: {
      id: 'sandboxes',
      name: 'gVisor Sandboxes + Egress Proxy',
      pillar: 'hybrid',
      pillars: ['run', 'govern'],
      badge: 'Run / Govern',
      badgeClass: 'pb-badge pb-badge-hybrid',
      note: 'Isolation + secret injection',
      job: 'Runs untrusted code inside user-space kernels and swaps placeholder keys only on egress.',
      stack: ['gVisor', 'Agent Substrate', 'Egress Proxy', 'Snapshots'],
      why: 'Even a prompt-injected agent stays isolated from the node with zero raw credentials.'
    },
    gateway: {
      id: 'gateway',
      name: 'Model & MCP Gateway',
      pillar: 'run',
      pillars: ['run'],
      badge: 'Run',
      badgeClass: 'pb-badge pb-badge-run',
      note: 'agentgateway + kgateway',
      job: 'Routes every LLM, MCP tool and ingress call through one controlled choke point.',
      stack: ['agentgateway', 'kgateway', 'Gateway API', 'MCP'],
      why: 'Enforces per-client limits, swaps model providers cleanly and centralizes provider keys.'
    },
    policy: {
      id: 'policy',
      name: 'Policy & Network',
      pillar: 'govern',
      pillars: ['govern'],
      badge: 'Govern',
      badgeClass: 'pb-badge pb-badge-govern',
      note: 'Kyverno + Calico default-deny',
      job: 'Blocks unsafe workloads at admission and closes every pod network path by default.',
      stack: ['Kyverno', 'Calico', 'NetworkPolicy', 'Digest Pinning'],
      why: 'Stops unpinned images, privileged containers and lateral movement before code ever runs.'
    },
    observability: {
      id: 'observability',
      name: 'Observability & Proof',
      pillar: 'trust',
      pillars: ['trust'],
      badge: 'Trust',
      badgeClass: 'pb-badge pb-badge-trust',
      note: 'OpenTelemetry, Jaeger, Checks & Evals',
      job: 'Captures end-to-end traces and requires automated checks and evals before acceptance.',
      stack: ['OpenTelemetry', 'Jaeger', 'Clean Checks', 'Evals'],
      why: 'A result counts only when latency, cost and verification evidence are recorded.'
    },
    kubernetes: {
      id: 'kubernetes',
      name: 'Kubernetes You Own',
      pillar: 'base',
      pillars: [],
      badge: 'Remains',
      badgeClass: 'pb-badge',
      note: 'Durable foundation',
      job: 'Runs on standard Kubernetes across any cloud or on-premises environment via GitOps.',
      stack: ['Any Cloud', 'On-Premises', 'GitOps', 'Open CNCF'],
      why: 'Zero vendor lock-in. The durable foundation outlives every agent framework above it.'
    }
  };

  const TRACE_STEPS = [
    {
      title: 'Factory request',
      text: 'A software factory or A2A harness submits work over HTTPS into the platform.',
      focus: 'factories',
      active: ['factories'],
      path: [[316, 86]]
    },
    {
      title: 'Control Plane budget check',
      text: 'Control Plane verifies identity, reserves a token and time lease, and records the run.',
      focus: 'control',
      active: ['control', 'policy'],
      path: [[316, 86], [316, 134], [316, 196]]
    },
    {
      title: 'gVisor sandbox execution',
      text: 'kagent launches the agent inside a locked gVisor sandbox holding only a placeholder key.',
      focus: 'sandboxes',
      active: ['runtime', 'sandboxes'],
      path: [[316, 196], [316, 256], [316, 316]]
    },
    {
      title: 'Egress proxy injects real key',
      text: 'Calico permits egress only to the Egress Proxy, which injects the real secret in flight.',
      focus: 'policy',
      active: ['sandboxes', 'policy'],
      path: [[316, 316], [206, 316], [169, 316], [206, 316]]
    },
    {
      title: 'agentgateway routes LLM & MCP',
      text: 'agentgateway and kgateway enforce rate limits and route calls to models or MCP tools.',
      focus: 'gateway',
      active: ['gateway'],
      path: [[206, 316], [316, 316], [316, 376]]
    },
    {
      title: 'OpenTelemetry traces + checks verify proof',
      text: 'OpenTelemetry streams spans to Jaeger while clean checks and evals verify proof.',
      focus: 'observability',
      active: ['observability'],
      path: [[316, 376], [316, 422], [316, 462]]
    },
    {
      title: 'Output or human Decision',
      text: 'Verified output ships to the factory, or Control Plane pauses at a human Decision gate.',
      focus: 'control',
      active: ['control', 'factories'],
      path: [[316, 462], [426, 426], [426, 196], [316, 196], [316, 86]]
    }
  ];

  const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reduceMotion = reduceMotionQuery.matches;
  if (typeof reduceMotionQuery.addEventListener === 'function') {
    reduceMotionQuery.addEventListener('change', (e) => {
      reduceMotion = e.matches;
    });
  }

  function esc(str) {
    return String(str).replace(/[&<>"]/g, (c) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;'
    }[c]));
  }

  document.addEventListener('DOMContentLoaded', () => {
    initArchitecture();
    initKeyBoundary();
  });

  function initArchitecture() {
    const svg = document.getElementById('pb-arch-svg');
    const detailEl = document.getElementById('pb-detail-card');
    const layerNavBtns = Array.from(document.querySelectorAll('.pb-layer-btn'));
    const svgNodes = Array.from(document.querySelectorAll('#pb-arch-svg .iso-node'));
    const filterBtns = Array.from(document.querySelectorAll('.pb-pill'));

    const traceBtn = document.getElementById('pb-trace-btn');
    const traceBtnLabel = document.getElementById('pb-trace-btn-label');
    const prevBtn = document.getElementById('pb-trace-prev');
    const nextBtn = document.getElementById('pb-trace-next');
    const resetBtn = document.getElementById('pb-trace-reset');
    const traceKicker = document.getElementById('pb-trace-kicker');
    const traceText = document.getElementById('pb-trace-text');
    const stepDots = Array.from(document.querySelectorAll('.pb-step-dot'));
    const orb = document.getElementById('pb-trace-orb');

    if (!svg || !detailEl) return;

    let selectedId = 'control';
    let activeFilter = 'all';
    let traceState = 'idle'; // 'idle' | 'playing' | 'paused' | 'done'
    let traceIndex = -1;
    let stepTimer = null;
    let orbAnim = null;

    function setOrbPosition(x, y) {
      if (!orb) return;
      orb.setAttribute('transform', `translate(${x.toFixed(1)}, ${y.toFixed(1)})`);
    }

    function animateOrb(points, onArrive) {
      if (orbAnim) {
        cancelAnimationFrame(orbAnim);
        orbAnim = null;
      }
      if (!orb || !points || points.length === 0) return;

      orb.classList.add('is-on');
      const end = points[points.length - 1];

      if (reduceMotion || points.length === 1) {
        setOrbPosition(end[0], end[1]);
        if (onArrive) onArrive();
        return;
      }

      const durations = [];
      let totalDist = 0;
      for (let i = 0; i < points.length - 1; i++) {
        const dx = points[i + 1][0] - points[i][0];
        const dy = points[i + 1][1] - points[i][1];
        const d = Math.hypot(dx, dy);
        durations.push(d);
        totalDist += d;
      }

      const duration = Math.min(950, Math.max(420, totalDist * 2.1));
      const start = performance.now();

      function tick(now) {
        const raw = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - raw, 3);
        const targetDist = eased * totalDist;

        let acc = 0;
        let segIdx = 0;
        while (segIdx < durations.length - 1 && acc + durations[segIdx] < targetDist) {
          acc += durations[segIdx];
          segIdx++;
        }

        const segLen = durations[segIdx] || 1;
        const localT = (targetDist - acc) / segLen;
        const p0 = points[segIdx];
        const p1 = points[segIdx + 1];
        const x = p0[0] + (p1[0] - p0[0]) * localT;
        const y = p0[1] + (p1[1] - p0[1]) * localT;
        setOrbPosition(x, y);

        if (raw < 1) {
          orbAnim = requestAnimationFrame(tick);
        } else {
          orbAnim = null;
          if (onArrive) onArrive();
        }
      }

      orbAnim = requestAnimationFrame(tick);
    }

    function renderDetail(id, animate = true) {
      const layer = LAYERS[id];
      if (!layer) return;

      detailEl.innerHTML = `
        <div class="pb-detail-head">
          <span class="${layer.badgeClass}">${esc(layer.badge)}</span>
          <span class="pb-detail-note">${esc(layer.note)}</span>
        </div>
        <h3>${esc(layer.name)}</h3>
        <p class="pb-detail-job">${esc(layer.job)}</p>
        <div class="pb-detail-block">
          <span class="pb-detail-label">Open-source stack</span>
          <div class="pb-stack-chips">
            ${layer.stack.map((item) => `<span>${esc(item)}</span>`).join('')}
          </div>
        </div>
        <div class="pb-detail-block">
          <span class="pb-detail-label">Why it matters</span>
          <p class="pb-detail-why">${esc(layer.why)}</p>
        </div>
      `;

      if (animate && !reduceMotion) {
        detailEl.classList.remove('is-entering');
        void detailEl.offsetWidth;
        detailEl.classList.add('is-entering');
      }
    }

    function syncHighlights() {
      const step = traceIndex >= 0 ? TRACE_STEPS[traceIndex] : null;
      const activeSet = step ? new Set(step.active) : new Set([selectedId]);

      svgNodes.forEach((node) => {
        const id = node.dataset.layer;
        node.setAttribute('data-active', String(activeSet.has(id)));
      });

      layerNavBtns.forEach((btn) => {
        const id = btn.dataset.layer;
        btn.setAttribute('aria-pressed', String(id === selectedId));
      });
    }

    function applyFilter(pillar) {
      activeFilter = pillar;
      filterBtns.forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.dataset.pillar === pillar));
      });

      const matches = (id) => {
        if (pillar === 'all') return true;
        const info = LAYERS[id];
        return info && info.pillars.includes(pillar);
      };

      svgNodes.forEach((node) => {
        node.setAttribute('data-dimmed', String(!matches(node.dataset.layer)));
      });

      layerNavBtns.forEach((btn) => {
        btn.setAttribute('data-dimmed', String(!matches(btn.dataset.layer)));
      });

      if (pillar !== 'all' && !matches(selectedId) && traceState === 'idle') {
        const firstMatch = Object.keys(LAYERS).find((id) => matches(id));
        if (firstMatch) selectLayer(firstMatch, false);
      }
    }

    function selectLayer(id, animate = true) {
      if (!LAYERS[id]) return;
      selectedId = id;
      renderDetail(id, animate);
      syncHighlights();
    }

    function updateTraceUI() {
      const active = traceState !== 'idle';
      if (prevBtn) {
        prevBtn.hidden = !active;
        prevBtn.disabled = traceIndex <= 0;
      }
      if (nextBtn) {
        nextBtn.hidden = !active;
        nextBtn.disabled = traceIndex >= TRACE_STEPS.length - 1;
      }
      if (resetBtn) {
        resetBtn.hidden = !active;
      }

      if (traceBtnLabel) {
        if (traceState === 'playing') traceBtnLabel.textContent = 'Pause';
        else if (traceState === 'paused') traceBtnLabel.textContent = 'Resume';
        else if (traceState === 'done') traceBtnLabel.textContent = 'Replay trace';
        else traceBtnLabel.textContent = 'Trace a run';
      }

      stepDots.forEach((dot, idx) => {
        dot.classList.toggle('is-current', idx === traceIndex);
        dot.classList.toggle('is-done', traceIndex > idx);
      });

      if (traceIndex >= 0) {
        const step = TRACE_STEPS[traceIndex];
        traceKicker.textContent = `Step ${traceIndex + 1} / ${TRACE_STEPS.length} · ${step.title}`;
        traceText.textContent = step.text;
      } else {
        traceKicker.textContent = 'Ready · Interactive architecture';
        traceText.textContent = 'Click or hover any layer to inspect it, or press Trace a run to follow a request end to end.';
      }
    }

    function goToStep(index, autoAdvance) {
      if (stepTimer) {
        clearTimeout(stepTimer);
        stepTimer = null;
      }

      if (index >= TRACE_STEPS.length) {
        traceState = 'done';
        updateTraceUI();
        return;
      }

      traceIndex = Math.max(0, Math.min(TRACE_STEPS.length - 1, index));
      const step = TRACE_STEPS[traceIndex];
      selectedId = step.focus;
      renderDetail(step.focus, true);
      syncHighlights();
      updateTraceUI();

      animateOrb(step.path, () => {
        if (autoAdvance && traceState === 'playing') {
          const dwell = reduceMotion ? 1900 : 2200;
          stepTimer = setTimeout(() => {
            if (traceIndex === TRACE_STEPS.length - 1) {
              traceState = 'done';
              updateTraceUI();
            } else {
              goToStep(traceIndex + 1, true);
            }
          }, dwell);
        }
      });
    }

    function stopTrace() {
      if (stepTimer) {
        clearTimeout(stepTimer);
        stepTimer = null;
      }
      if (orbAnim) {
        cancelAnimationFrame(orbAnim);
        orbAnim = null;
      }
      traceState = 'idle';
      traceIndex = -1;
      if (orb) orb.classList.remove('is-on');
      syncHighlights();
      updateTraceUI();
    }

    // Bind layer clicks and hover
    svgNodes.forEach((node) => {
      const id = node.dataset.layer;
      node.addEventListener('click', () => {
        if (traceState === 'playing') {
          traceState = 'paused';
          if (stepTimer) clearTimeout(stepTimer);
          updateTraceUI();
        }
        selectLayer(id, true);
      });
      node.addEventListener('mouseenter', () => {
        if (traceState === 'playing') return;
        if (selectedId !== id) selectLayer(id, false);
      });
      node.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectLayer(id, true);
        }
      });
    });

    layerNavBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (traceState === 'playing') {
          traceState = 'paused';
          if (stepTimer) clearTimeout(stepTimer);
          updateTraceUI();
        }
        selectLayer(btn.dataset.layer, true);
      });
    });

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        applyFilter(btn.dataset.pillar);
      });
    });

    if (traceBtn) {
      traceBtn.addEventListener('click', () => {
        if (traceState === 'playing') {
          traceState = 'paused';
          if (stepTimer) clearTimeout(stepTimer);
          updateTraceUI();
        } else if (traceState === 'paused') {
          traceState = 'playing';
          updateTraceUI();
          const nextIdx = traceIndex >= TRACE_STEPS.length - 1 ? 0 : traceIndex + 1;
          stepTimer = setTimeout(() => goToStep(nextIdx, true), 350);
        } else {
          if (activeFilter !== 'all') applyFilter('all');
          traceState = 'playing';
          goToStep(0, true);
        }
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (traceIndex <= 0) return;
        traceState = 'paused';
        goToStep(traceIndex - 1, false);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (traceIndex >= TRACE_STEPS.length - 1) return;
        traceState = 'paused';
        goToStep(traceIndex + 1, false);
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', stopTrace);
    }

    stepDots.forEach((dot, idx) => {
      dot.addEventListener('click', () => {
        if (activeFilter !== 'all') applyFilter('all');
        traceState = 'paused';
        goToStep(idx, false);
      });
    });

    // Initial render
    selectLayer('control', false);
    updateTraceUI();
  }

  function initKeyBoundary() {
    const svg = document.getElementById('pb-ks-svg');
    const modeBtns = Array.from(document.querySelectorAll('.pb-mode-btn'));
    const steps = Array.from(document.querySelectorAll('.pb-ks-step'));

    const packet = document.getElementById('ks-packet');
    const packetDot = document.getElementById('ks-packet-dot');
    const packetTag = document.getElementById('ks-packet-tag');
    const secretPulse = document.getElementById('ks-secret-pulse');
    const wire1 = document.getElementById('ks-wire-1');
    const wire2 = document.getElementById('ks-wire-2');
    const wire3 = document.getElementById('ks-wire-3');
    const proxyBox = document.getElementById('ks-box-proxy');
    const gwBox = document.getElementById('ks-box-gw');
    const llmBox = document.getElementById('ks-box-llm');

    if (!svg || !packet) return;

    let mode = 'allowed';
    let rafId = null;
    let t0 = null;

    function setStepsState(litIndex, blockedMode) {
      steps.forEach((el, idx) => {
        el.classList.remove('is-lit', 'is-blocked');
        if (blockedMode) {
          if (idx === 0 || idx === 1) el.classList.add('is-blocked');
        } else if (idx === litIndex) {
          el.classList.add('is-lit');
        }
      });
    }

    function applyStaticState() {
      if (mode === 'allowed') {
        packet.setAttribute('transform', 'translate(334, 118)');
        packet.setAttribute('opacity', '1');
        packetDot.setAttribute('fill', 'var(--accent)');
        packetTag.textContent = 'sk-live-***';
        packetTag.setAttribute('fill', 'var(--accent-ink)');
        if (secretPulse) secretPulse.setAttribute('opacity', '1');
        wire1.classList.add('is-hot');
        wire2.classList.add('is-hot');
        wire3.classList.add('is-hot');
        proxyBox.classList.add('is-hot');
        gwBox.classList.remove('is-hot');
        llmBox.classList.remove('is-hot');
        setStepsState(2, false);
      } else {
        packet.setAttribute('transform', 'translate(216, 198)');
        packet.setAttribute('opacity', '1');
        packetDot.setAttribute('fill', 'var(--pb-danger)');
        packetTag.textContent = 'BLOCKED';
        packetTag.setAttribute('fill', 'var(--pb-danger-ink)');
        if (secretPulse) secretPulse.setAttribute('opacity', '0');
        wire1.classList.remove('is-hot');
        wire2.classList.remove('is-hot');
        wire3.classList.remove('is-hot');
        proxyBox.classList.remove('is-hot');
        gwBox.classList.remove('is-hot');
        llmBox.classList.remove('is-hot');
        setStepsState(-1, true);
      }
    }

    function animateBoundary(now) {
      if (reduceMotion) {
        applyStaticState();
        return;
      }

      if (t0 === null) t0 = now;

      if (mode === 'allowed') {
        const cycle = 3600;
        const p = ((now - t0) % cycle) / cycle;

        if (p < 0.30) {
          const u = p / 0.30;
          const x = 174 + (264 - 174) * u;
          packet.setAttribute('transform', `translate(${x.toFixed(1)}, 118)`);
          packet.setAttribute('opacity', '1');
          packetDot.setAttribute('fill', 'var(--muted)');
          packetTag.textContent = 'plh_9f2a';
          packetTag.setAttribute('fill', 'var(--text)');
          if (secretPulse) secretPulse.setAttribute('opacity', '0');

          wire1.classList.add('is-hot');
          wire2.classList.remove('is-hot');
          wire3.classList.remove('is-hot');
          proxyBox.classList.remove('is-hot');
          gwBox.classList.remove('is-hot');
          llmBox.classList.remove('is-hot');
          setStepsState(x < 224 ? 0 : 1, false);
        } else if (p < 0.52) {
          const u = (p - 0.30) / 0.22;
          const x = 264 + (404 - 264) * u;
          packet.setAttribute('transform', `translate(${x.toFixed(1)}, 118)`);
          packet.setAttribute('opacity', '1');
          const swapped = u > 0.45;
          packetDot.setAttribute('fill', swapped ? 'var(--accent)' : 'var(--muted)');
          packetTag.textContent = swapped ? 'sk-live-***' : 'plh_9f2a';
          packetTag.setAttribute('fill', swapped ? 'var(--accent-ink)' : 'var(--text)');

          if (secretPulse) {
            const sy = 188 - (188 - 162) * Math.min(1, u * 1.4);
            secretPulse.setAttribute('cy', sy.toFixed(1));
            secretPulse.setAttribute('opacity', u < 0.75 ? '1' : '0');
          }

          wire1.classList.remove('is-hot');
          wire2.classList.remove('is-hot');
          wire3.classList.remove('is-hot');
          proxyBox.classList.add('is-hot');
          gwBox.classList.remove('is-hot');
          llmBox.classList.remove('is-hot');
          setStepsState(2, false);
        } else if (p < 0.90) {
          const u = (p - 0.52) / 0.38;
          const x = 404 + (614 - 404) * u;
          packet.setAttribute('transform', `translate(${x.toFixed(1)}, 118)`);
          packet.setAttribute('opacity', '1');
          packetDot.setAttribute('fill', 'var(--accent)');
          packetTag.textContent = 'sk-live-***';
          packetTag.setAttribute('fill', 'var(--accent-ink)');
          if (secretPulse) secretPulse.setAttribute('opacity', '0');

          wire1.classList.remove('is-hot');
          wire2.classList.toggle('is-hot', x < 458);
          wire3.classList.toggle('is-hot', x >= 584);
          proxyBox.classList.remove('is-hot');
          gwBox.classList.toggle('is-hot', x >= 458 && x < 584);
          llmBox.classList.toggle('is-hot', x >= 584);
          setStepsState(3, false);
        } else {
          packet.setAttribute('opacity', '0');
          wire3.classList.remove('is-hot');
          llmBox.classList.add('is-hot');
          setStepsState(3, false);
        }
      } else {
        const cycle = 2400;
        const p = ((now - t0) % cycle) / cycle;

        wire1.classList.remove('is-hot');
        wire2.classList.remove('is-hot');
        wire3.classList.remove('is-hot');
        proxyBox.classList.remove('is-hot');
        gwBox.classList.remove('is-hot');
        llmBox.classList.remove('is-hot');
        if (secretPulse) secretPulse.setAttribute('opacity', '0');

        if (p < 0.45) {
          const u = p / 0.45;
          const x = 160 + (216 - 160) * u;
          const y = 162 + (198 - 162) * u;
          packet.setAttribute('transform', `translate(${x.toFixed(1)}, ${y.toFixed(1)})`);
          packet.setAttribute('opacity', '1');
          packetDot.setAttribute('fill', 'var(--muted)');
          packetTag.textContent = 'plh_9f2a';
          packetTag.setAttribute('fill', 'var(--text)');
          setStepsState(-1, true);
        } else if (p < 0.85) {
          packet.setAttribute('transform', 'translate(216, 198)');
          packet.setAttribute('opacity', '1');
          packetDot.setAttribute('fill', 'var(--pb-danger)');
          packetTag.textContent = 'BLOCKED';
          packetTag.setAttribute('fill', 'var(--pb-danger-ink)');
          setStepsState(-1, true);
        } else {
          packet.setAttribute('opacity', '0');
        }
      }

      rafId = requestAnimationFrame(animateBoundary);
    }

    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        mode = btn.dataset.mode;
        svg.setAttribute('data-mode', mode);
        modeBtns.forEach((b) => {
          b.setAttribute('aria-pressed', String(b === btn));
        });
        t0 = null;
        if (reduceMotion) applyStaticState();
      });
    });

    svg.setAttribute('data-mode', mode);
    if (reduceMotion) {
      applyStaticState();
    } else {
      rafId = requestAnimationFrame(animateBoundary);
    }
  }
})();
