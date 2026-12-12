const fs = require('fs');
const path = require('path');

const dataFiles = ['pca-data.js', 'classification-data.js', 'discriminant-data.js'];
let nakedFound = 0;

dataFiles.forEach(fname => {
  const filePath = path.join('BT2_Gaussian-Naive_Bayes-LDA-QDA-classifiers/view/data', fname);
  const content = fs.readFileSync(filePath, 'utf-8');
  const data = JSON.parse(content.match(/window\.\w+\s*=\s*(\[[\s\S]*\]);/)[1]);

  function inspect(str, ctx) {
    if (!str) return;
    // Strip $$...$$ and $...$
    const clean = str.replace(/\$\$[\s\S]*?\$\$/g, '').replace(/\$[^\$]+?\$/g, '');
    // Check for LaTeX commands like \frac, \sum, \in, \mu, \Sigma, \delta, \pi, \mathbf, \mathbb
    const matches = clean.match(/\\[a-zA-Z]{2,}(?:\{[^}]*\})?/g);
    if (matches) {
      matches.forEach(m => {
        // filter out legitimate escapes or non-math
        if (['\\n', '\\t', '\\r'].includes(m)) return;
        nakedFound++;
        console.log(`[NAKED LATEX] in ${ctx}: "${m}"`);
        console.log(`    Full text: ${str.substring(0, 120)}...\n`);
      });
    }
  }

  data.forEach(s => {
    const p = `${fname} Slide ${s.slide_number}`;
    inspect(s.lecturer_voice, `${p} lecturer_voice`);
    inspect(s.title, `${p} title`);
    if (s.math_breakdown) {
      inspect(s.math_breakdown.formula_name, `${p} formula_name`);
      inspect(s.math_breakdown.original_form, `${p} original_form`);
      inspect(s.math_breakdown.significance, `${p} significance`);
      (s.math_breakdown.steps || []).forEach(st => {
        inspect(st.title, `${p} Step ${st.step_num} title`);
        inspect(st.explanation, `${p} Step ${st.step_num} explanation`);
      });
    }
    if (s.slow_learner_corner) {
      inspect(s.slow_learner_corner.analogy, `${p} analogy`);
      inspect(s.slow_learner_corner.plain_explanation, `${p} plain_explanation`);
      inspect(s.slow_learner_corner.faq, `${p} faq`);
    }
    (s.key_takeaways || []).forEach((t, i) => inspect(t, `${p} takeaway ${i+1}`));
  });
});

console.log(`Total naked LaTeX instances found: ${nakedFound}`);
