/**
 * FEATURE-TRANSFORMER.JS — Interactive Simulators & Widgets for Feature Transformer Deep Dive
 * Course: CS2229 - UIT VNUHCM | Academic Year 2026
 * Modules:
 *  1. KaTeX Math Auto-Renderer
 *  2. Interactive GLU Gating Simulator (Sigmoid Curve + Soft Gating)
 *  3. Interactive Decision Aggregation & Softmax Simulator
 *  4. Parameter Scaling & Architecture Calculator (Shared vs Indep)
 *  5. Academic Q&A Accordion Controller (7 Master Questions)
 */

(function () {
    'use strict';

    // ==========================================
    // 1. KATEX AUTO-RENDERER
    // ==========================================
    function renderMathSafe() {
        if (typeof renderMathInElement === 'function') {
            renderMathInElement(document.body, {
                delimiters: [
                    { left: '$$', right: '$$', display: true },
                    { left: '$', right: '$', display: false },
                    { left: '\\[', right: '\\]', display: true },
                    { left: '\\(', right: '\\)', display: false }
                ],
                throwOnError: false,
                ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code']
            });
        }
    }

    // ==========================================
    // 2. INTERACTIVE GLU GATING SIMULATOR
    // ==========================================
    function initGluSimulator() {
        const zbSlider = document.getElementById('glu-zb-slider');
        const zaInput = document.getElementById('glu-za-input');
        const zbValDisplay = document.getElementById('glu-zb-val');
        const zaValDisplay = document.getElementById('glu-za-val');
        const sigmoidDisplay = document.getElementById('glu-sigmoid-val');
        const gluOutDisplay = document.getElementById('glu-out-val');
        const reluOutDisplay = document.getElementById('glu-relu-val');
        const svgDot = document.getElementById('glu-curve-dot');
        const svgPath = document.getElementById('glu-curve-path');

        if (!zbSlider || !zaInput) return;

        function sigmoid(x) {
            return 1 / (1 + Math.exp(-x));
        }

        function drawSigmoidCurve() {
            if (!svgPath) return;
            const w = 400;
            const h = 160;
            const padX = 35;
            const padY = 25;
            const plotW = w - 2 * padX;
            const plotH = h - 2 * padY;

            let pathData = '';
            for (let px = 0; px <= plotW; px += 2) {
                const normX = px / plotW;
                const xVal = -6 + normX * 12;
                const yVal = sigmoid(xVal);
                const py = (h - padY) - yVal * plotH;
                const canvasX = padX + px;
                if (px === 0) {
                    pathData += `M ${canvasX.toFixed(1)} ${py.toFixed(1)}`;
                } else {
                    pathData += ` L ${canvasX.toFixed(1)} ${py.toFixed(1)}`;
                }
            }
            svgPath.setAttribute('d', pathData);
        }

        function updateGlu() {
            const zb = parseFloat(zbSlider.value);
            const za = parseFloat(zaInput.value);
            const sig = sigmoid(zb);
            const gluOut = za * sig;
            const reluOut = Math.max(0, za);

            if (zbValDisplay) zbValDisplay.textContent = zb.toFixed(2);
            if (zaValDisplay) zaValDisplay.textContent = za.toFixed(2);
            if (sigmoidDisplay) sigmoidDisplay.textContent = sig.toFixed(4);
            if (gluOutDisplay) gluOutDisplay.textContent = gluOut.toFixed(4);
            if (reluOutDisplay) reluOutDisplay.textContent = reluOut.toFixed(2);

            if (svgDot) {
                const w = 400;
                const h = 160;
                const padX = 35;
                const padY = 25;
                const plotW = w - 2 * padX;
                const plotH = h - 2 * padY;

                const normX = (zb + 6) / 12;
                const cx = padX + normX * plotW;
                const cy = (h - padY) - sig * plotH;

                svgDot.setAttribute('cx', cx.toFixed(1));
                svgDot.setAttribute('cy', cy.toFixed(1));
            }
        }

        zbSlider.addEventListener('input', updateGlu);
        zaInput.addEventListener('input', updateGlu);

        drawSigmoidCurve();
        updateGlu();
    }

    // ==========================================
    // 3. INTERACTIVE DECISION AGGREGATION SIMULATOR
    // ==========================================
    function initAggregationSimulator() {
        const stepCheckboxes = [
            document.getElementById('agg-step1-chk'),
            document.getElementById('agg-step2-chk'),
            document.getElementById('agg-step3-chk')
        ];

        // Step 1: d[1] = [2, -1] -> ReLU = [2, 0]
        // Step 2: d[2] = [-0.5, 3] -> ReLU = [0, 3]
        // Step 3: d[3] = [1, 2] -> ReLU = [1, 2]
        const rawVectors = [
            [2.0, -1.0],
            [-0.5, 3.0],
            [1.0, 2.0]
        ];

        // W_final matrix (2 classes x 2 dimensions)
        const W_final = [
            [1.0, -0.5],
            [-0.5, 1.0]
        ];

        function relu(v) {
            return [Math.max(0, v[0]), Math.max(0, v[1])];
        }

        function softmax(logits) {
            const maxL = Math.max(...logits);
            const exp0 = Math.exp(logits[0] - maxL);
            const exp1 = Math.exp(logits[1] - maxL);
            const sumExp = exp0 + exp1;
            return [exp0 / sumExp, exp1 / sumExp];
        }

        function updateAggregation() {
            let dout = [0.0, 0.0];
            let activeStepsCount = 0;

            stepCheckboxes.forEach((chk, idx) => {
                if (chk && chk.checked) {
                    activeStepsCount++;
                    const r = relu(rawVectors[idx]);
                    dout[0] += r[0];
                    dout[1] += r[1];
                }
            });

            // Logits = W_final * d_out
            const logit0 = W_final[0][0] * dout[0] + W_final[0][1] * dout[1];
            const logit1 = W_final[1][0] * dout[0] + W_final[1][1] * dout[1];
            const probs = softmax([logit0, logit1]);

            const doutEl = document.getElementById('agg-dout-val');
            const logitEl = document.getElementById('agg-logits-val');
            const p1El = document.getElementById('agg-p1-val');
            const p2El = document.getElementById('agg-p2-val');
            const bar1 = document.getElementById('agg-bar1');
            const bar2 = document.getElementById('agg-bar2');
            const classVerdict = document.getElementById('agg-verdict');

            if (doutEl) doutEl.textContent = `[${dout[0].toFixed(2)}, ${dout[1].toFixed(2)}]`;
            if (logitEl) logitEl.textContent = `[${logit0.toFixed(2)}, ${logit1.toFixed(2)}]`;

            const pct1 = (probs[0] * 100).toFixed(2);
            const pct2 = (probs[1] * 100).toFixed(2);

            if (p1El) p1El.textContent = `${pct1}%`;
            if (p2El) p2El.textContent = `${pct2}%`;

            if (bar1) bar1.style.width = `${pct1}%`;
            if (bar2) bar2.style.width = `${pct2}%`;

            if (classVerdict) {
                if (activeStepsCount === 0) {
                    classVerdict.textContent = 'Chưa chọn Step nào (d_out = [0, 0])';
                    classVerdict.style.color = 'var(--text-muted)';
                } else if (probs[1] > probs[0]) {
                    classVerdict.textContent = `Dự đoán Lớp 2 (Xác suất ${pct2}%)`;
                    classVerdict.style.color = 'var(--primary)';
                } else {
                    classVerdict.textContent = `Dự đoán Lớp 1 (Xác suất ${pct1}%)`;
                    classVerdict.style.color = 'var(--accent)';
                }
            }
        }

        stepCheckboxes.forEach(chk => {
            if (chk) chk.addEventListener('change', updateAggregation);
        });

        updateAggregation();
    }

    // ==========================================
    // 4. PARAMETER SCALING CALCULATOR
    // ==========================================
    function initParamCalculator() {
        const hInput = document.getElementById('calc-h');
        const stepsInput = document.getElementById('calc-steps');
        const sharedInput = document.getElementById('calc-shared');
        const indepInput = document.getElementById('calc-indep');

        const outSharedEl = document.getElementById('calc-out-shared-params');
        const outIndepEl = document.getElementById('calc-out-indep-params');
        const outHybridEl = document.getElementById('calc-out-hybrid-params');
        const outSavingsEl = document.getElementById('calc-out-savings');

        if (!hInput || !stepsInput) return;

        function updateParams() {
            const H = parseInt(hInput.value, 10) || 64;
            const Nsteps = parseInt(stepsInput.value, 10) || 5;
            const Lshared = parseInt(sharedInput.value, 10) || 2;
            const Lindep = parseInt(indepInput.value, 10) || 2;
            const LtotalPerStep = Lshared + Lindep;

            // In GLU, FC projects from H to 2H.
            // FC weights = H * 2H = 2*H^2, bias = 2H.
            // BN weights + biases = 2 * (2H) = 4H.
            // Total per layer block ~ 2*H^2 + 6*H.
            const paramsPerLayer = 2 * H * H + 6 * H;

            const totalIndependent = Nsteps * LtotalPerStep * paramsPerLayer;
            const totalFullyShared = LtotalPerStep * paramsPerLayer;
            const totalHybrid = (Lshared * paramsPerLayer) + (Nsteps * Lindep * paramsPerLayer);

            const savingsPct = (((totalIndependent - totalHybrid) / totalIndependent) * 100).toFixed(1);

            if (outSharedEl) outSharedEl.textContent = totalFullyShared.toLocaleString();
            if (outIndepEl) outIndepEl.textContent = totalIndependent.toLocaleString();
            if (outHybridEl) outHybridEl.textContent = totalHybrid.toLocaleString();
            if (outSavingsEl) outSavingsEl.textContent = `${savingsPct}%`;
        }

        [hInput, stepsInput, sharedInput, indepInput].forEach(inp => {
            if (inp) inp.addEventListener('input', updateParams);
        });

        updateParams();
    }

    // ==========================================
    // 5. ACADEMIC Q&A ACCORDION CONTROLLER
    // ==========================================
    function initQaAccordion() {
        const qaCards = document.querySelectorAll('.qa-card');
        qaCards.forEach(card => {
            const qHeader = card.querySelector('.qa-question');
            if (qHeader) {
                qHeader.addEventListener('click', () => {
                    card.classList.toggle('open');
                });
            }
        });

        // Expand All / Collapse All buttons if present
        const expandAllBtn = document.getElementById('btn-qa-expand-all');
        const collapseAllBtn = document.getElementById('btn-qa-collapse-all');

        if (expandAllBtn) {
            expandAllBtn.addEventListener('click', () => {
                qaCards.forEach(c => c.classList.add('open'));
            });
        }
        if (collapseAllBtn) {
            collapseAllBtn.addEventListener('click', () => {
                qaCards.forEach(c => c.classList.remove('open'));
            });
        }
    }

    // ==========================================
    // BOOTSTRAP ALL ON DOM LOAD
    // ==========================================
    document.addEventListener('DOMContentLoaded', () => {
        renderMathSafe();
        initGluSimulator();
        initAggregationSimulator();
        initParamCalculator();
        initQaAccordion();
    });

    window.addEventListener('load', () => {
        renderMathSafe();
    });

})();
