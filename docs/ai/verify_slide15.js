const fs = require('fs');
const katex = require('D:/NodeJS/npm_cache/_npx/8c2cfac42696c54b/node_modules/katex');

const d = fs.readFileSync('BT2_Gaussian-Naive_Bayes-LDA-QDA-classifiers/view/data/discriminant-data.js', 'utf8');
const jsonStr = d.replace(/^(const|var|let|window\.[A-Za-z0-9_]+)\s*=\s*/, '').replace(/;\s*$/, '');
const data = JSON.parse(jsonStr);

const s15 = data.find(s => s.slide_number === 15);
console.log('Slide 15 Title:', s15.title);
console.log('Math Breakdown:', s15.math_breakdown.formula_name);
console.log('Original Form:', s15.math_breakdown.original_form);

// Render each step latex
s15.math_breakdown.steps.forEach((step, i) => {
    console.log(`Step ${i + 1}: ${step.title}`);
    console.log(`  Latex: ${step.latex}`);
    const rendered = katex.renderToString(step.latex, { throwOnError: true, displayMode: true });
    console.log(`  KaTeX render OK! (length: ${rendered.length})`);
});
