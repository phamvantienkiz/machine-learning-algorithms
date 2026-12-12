const fs = require('fs');
const path = require('path');
const katex = require('D:/NodeJS/npm_cache/_npx/8c2cfac42696c54b/node_modules/katex');

let errCount = 0;
let formulaCount = 0;

function test(latex, ctx) {
  if (!latex || !latex.trim()) return;
  formulaCount++;
  try {
    katex.renderToString(latex.trim(), { throwOnError: true, strict: 'ignore' });
  } catch(e) {
    errCount++;
    console.log(`>>> ERROR in ${ctx}:`);
    console.log(`    Message: ${e.message}`);
    console.log(`    Formula: ${latex}\n`);
  }
}

function checkText(txt, ctx) {
  if (!txt) return;
  const blocks = txt.match(/\$\$([\s\S]*?)\$\$/g);
  if (blocks) blocks.forEach(b => test(b.slice(2, -2), ctx + ' (block $$)'));
  const noBlocks = txt.replace(/\$\$[\s\S]*?\$\$/g, '');
  const inlines = noBlocks.match(/\$([^\$]+?)\$/g);
  if (inlines) inlines.forEach(i => test(i.slice(1, -1), ctx + ' (inline $)'));
}

const dataFiles = ['pca-data.js', 'classification-data.js', 'discriminant-data.js'];
dataFiles.forEach(fname => {
  const filePath = path.join('BT2_Gaussian-Naive_Bayes-LDA-QDA-classifiers/view/data', fname);
  const content = fs.readFileSync(filePath, 'utf-8');
  const data = JSON.parse(content.match(/window\.\w+\s*=\s*(\[[\s\S]*\]);/)[1]);
  data.forEach(s => {
    const p = `${fname} Slide ${s.slide_number}`;
    checkText(s.lecturer_voice, `${p} lecturer_voice`);
    checkText(s.title, `${p} title`);
    if (s.math_breakdown) {
      checkText(s.math_breakdown.formula_name, `${p} formula_name`);
      checkText(s.math_breakdown.original_form, `${p} original_form`);
      checkText(s.math_breakdown.significance, `${p} significance`);
      (s.math_breakdown.steps || []).forEach(st => {
        const sp = `${p} Step ${st.step_num}`;
        checkText(st.title, `${sp} title`);
        test(st.latex, `${sp} latex`);
        checkText(st.explanation, `${sp} explanation`);
      });
    }
    if (s.slow_learner_corner) {
      checkText(s.slow_learner_corner.analogy, `${p} analogy`);
      checkText(s.slow_learner_corner.plain_explanation, `${p} plain_explanation`);
      checkText(s.slow_learner_corner.faq, `${p} faq`);
    }
    (s.key_takeaways || []).forEach((t, i) => checkText(t, `${p} takeaway ${i+1}`));
  });
});

const htmlFiles = ['index.html', 'pca.html', 'classification.html', 'discriminant.html'];
htmlFiles.forEach(hf => {
  const filePath = path.join('BT2_Gaussian-Naive_Bayes-LDA-QDA-classifiers/view', hf);
  const c = fs.readFileSync(filePath, 'utf-8');
  checkText(c, hf);
});

console.log(`================ AUDIT COMPLETE ================`);
console.log(`Total formulas validated across all files: ${formulaCount}`);
console.log(`Total errors found: ${errCount}`);
