const fs = require('fs');
const path = require('path');
const katex = require('D:/NodeJS/npm_cache/_npx/8c2cfac42696c54b/node_modules/katex');

const DATA_DIR = path.resolve('BT2_Gaussian-Naive_Bayes-LDA-QDA-classifiers/view/data');
const VIEW_DIR = path.resolve('BT2_Gaussian-Naive_Bayes-LDA-QDA-classifiers/view');

let totalTested = 0;
let errors = [];
let warnings = [];

function testFormula(latex, context, displayMode = false) {
  if (!latex || !latex.trim()) return;
  totalTested++;
  try {
    katex.renderToString(latex.trim(), {
      displayMode,
      throwOnError: true
    });
  } catch (err) {
    errors.push({
      context,
      latex: latex.trim(),
      message: err.message
    });
  }
}

function checkNakedLatex(text, context) {
  if (!text) return;
  // Remove all $$...$$ and $...$
  const stripped = text.replace(/\$\$[\s\S]*?\$\$/g, '').replace(/\$[^\$]+?\$/g, '');
  // Look for common LaTeX commands that were forgotten outside of math mode
  const nakedRegex = /\\[a-zA-Z]{2,}/g;
  let match;
  while ((match = nakedRegex.exec(stripped)) !== null) {
    const cmd = match[0];
    // Ignore harmless things or escape sequences if any
    if (['\\n', '\\t', '\\r'].includes(cmd)) continue;
    warnings.push({
      context,
      command: cmd,
      snippet: stripped.substring(Math.max(0, match.index - 20), Math.min(stripped.length, match.index + 30))
    });
  }
}

function extractAndTestInlineMath(text, context) {
  if (!text) return;
  
  // Test $$...$$
  const blockMatches = text.match(/\$\$([\s\S]*?)\$\$/g);
  if (blockMatches) {
    blockMatches.forEach(bm => {
      const inner = bm.slice(2, -2);
      testFormula(inner, `${context} (block $$)`, true);
    });
  }
  
  // Test $...$
  // First remove $$...$$ to avoid matching single $ inside $$
  const noBlock = text.replace(/\$\$[\s\S]*?\$\$/g, '');
  const inlineMatches = noBlock.match(/\$([^\$]+?)\$/g);
  if (inlineMatches) {
    inlineMatches.forEach(im => {
      const inner = im.slice(1, -1);
      testFormula(inner, `${context} (inline $)`, false);
    });
  }

  // Check for naked LaTeX outside $...$
  checkNakedLatex(text, context);
}

function validateDataFile(fileName, varName) {
  const filePath = path.join(DATA_DIR, fileName);
  const content = fs.readFileSync(filePath, 'utf-8');
  const match = content.match(/window\.\w+\s*=\s*(\[[\s\S]*\]);/);
  if (!match) {
    console.error(`Could not parse data from ${fileName}`);
    return;
  }
  
  const data = JSON.parse(match[1]);
  console.log(`\nValidating ${fileName} (${data.length} slides)...`);

  data.forEach(slide => {
    const sNum = slide.slide_number;
    const prefix = `[${fileName} Slide ${sNum}]`;

    // 1. Lecturer voice
    if (slide.lecturer_voice) {
      extractAndTestInlineMath(slide.lecturer_voice, `${prefix} lecturer_voice`);
    }

    // 2. Math breakdown
    if (slide.math_breakdown) {
      const mb = slide.math_breakdown;
      if (mb.formula_name) {
        extractAndTestInlineMath(mb.formula_name, `${prefix} formula_name`);
      }
      if (mb.original_form) {
        extractAndTestInlineMath(mb.original_form, `${prefix} original_form`);
      }
      if (mb.significance) {
        extractAndTestInlineMath(mb.significance, `${prefix} significance`);
      }

      (mb.steps || []).forEach(step => {
        const stepPrefix = `${prefix} Step ${step.step_num}`;
        if (step.title) {
          extractAndTestInlineMath(step.title, `${stepPrefix} title`);
        }
        if (step.latex) {
          testFormula(step.latex, `${stepPrefix} latex (display)`, true);
        }
        if (step.explanation) {
          extractAndTestInlineMath(step.explanation, `${stepPrefix} explanation`);
        }
      });
    }

    // 3. Slow learner corner
    if (slide.slow_learner_corner) {
      const sl = slide.slow_learner_corner;
      if (sl.analogy) extractAndTestInlineMath(sl.analogy, `${prefix} analogy`);
      if (sl.plain_explanation) extractAndTestInlineMath(sl.plain_explanation, `${prefix} plain_explanation`);
      if (sl.faq) extractAndTestInlineMath(sl.faq, `${prefix} faq`);
    }

    // 4. Key takeaways
    if (slide.key_takeaways) {
      slide.key_takeaways.forEach((t, i) => {
        extractAndTestInlineMath(t, `${prefix} takeaway ${i + 1}`);
      });
    }
  });
}

function validateHtmlFiles() {
  const htmlFiles = ['index.html', 'pca.html', 'classification.html', 'discriminant.html'];
  htmlFiles.forEach(hf => {
    const filePath = path.join(VIEW_DIR, hf);
    const content = fs.readFileSync(filePath, 'utf-8');
    extractAndTestInlineMath(content, `[${hf}]`);
  });
}

console.log('================ STARTING COMPREHENSIVE KATEX AUDIT ================');
validateDataFile('pca-data.js', 'PCA_DATA');
validateDataFile('classification-data.js', 'CLASSIFICATION_DATA');
validateDataFile('discriminant-data.js', 'DISCRIMINANT_DATA');
validateHtmlFiles();

console.log(`\n================ AUDIT SUMMARY ================`);
console.log(`Total formulas tested with KaTeX compiler: ${totalTested}`);
console.log(`Errors found: ${errors.length}`);
console.log(`Naked LaTeX warnings found: ${warnings.length}`);

if (errors.length > 0) {
  console.log('\n--- DETAILED ERRORS ---');
  errors.forEach((e, idx) => {
    console.log(`\n[ERROR #${idx + 1}] ${e.context}`);
    console.log(`Message: ${e.message}`);
    console.log(`Formula: ${e.latex}`);
  });
}

if (warnings.length > 0) {
  console.log('\n--- NAKED LATEX WARNINGS (Text missing $...$) ---');
  warnings.forEach((w, idx) => {
    console.log(`[WARN #${idx + 1}] ${w.context}: Command '${w.command}' around "...${w.snippet}..."`);
  });
}
