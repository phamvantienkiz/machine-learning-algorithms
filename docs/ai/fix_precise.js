const fs = require('fs');
const path = require('path');
const katex = require('D:/NodeJS/npm_cache/_npx/8c2cfac42696c54b/node_modules/katex');

function fixFile(fname, varName, customFix) {
  const fpath = path.join('BT2_Gaussian-Naive_Bayes-LDA-QDA-classifiers/view/data', fname);
  let text = fs.readFileSync(fpath, 'utf-8');
  
  // 1. Fix \a\arg\max -> \arg\max
  text = text.replace(/\\a\\arg\\max/g, '\\arg\\max');
  text = text.replace(/\\a\\arg/g, '\\arg');
  
  // 2. Fix \ end{bmatrix} -> \end{bmatrix}
  text = text.replace(/\\\s+end\{bmatrix\}/g, '\\end{bmatrix}');
  
  // Apply custom fixes
  if (customFix) {
    text = customFix(text);
  }

  // Parse JSON to verify syntax
  const match = text.match(/window\.\w+\s*=\s*(\[[\s\S]*\]);/);
  if (!match) {
    console.error(`Regex failed for ${fname}`);
    return;
  }
  
  const data = JSON.parse(match[1]);
  fs.writeFileSync(fpath, `window.${varName} = ${JSON.stringify(data, null, 2)};`, 'utf-8');
  console.log(`Saved clean ${fname}`);
}

// 1. PCA
fixFile('pca-data.js', 'PCA_DATA', (t) => {
  return t;
});

// 2. Classification
fixFile('classification-data.js', 'CLASSIFICATION_DATA', (t) => {
  // Slide 15 takeaway 1
  t = t.replace(
    /P\(y=k \\mid x\) = \\frac\{f_k\(x\)[\s\S]*?\\pi_j\}/g,
    'P(y=k \\mid x) = \\frac{f_k(x) \\pi_k}{\\sum_{j=1}^K f_j(x) \\pi_j}'
  );
  return t;
});

// 3. Discriminant
fixFile('discriminant-data.js', 'DISCRIMINANT_DATA', (t) => {
  // Slide 15 Step 3
  t = t.replace(/\\\s+end\{bmatrix\}/g, '\\end{bmatrix}');
  
  // Slide 19 Step 3 explanation
  t = t.replace(/\\hat\{\s*\}\_k/g, '\\hat{\\Sigma}_k');
  
  // Slide 49 takeaway 1
  t = t.replace(
    /f_k\(x\) = \\frac\{1\}\{\(2\\pi\)\^\{p\/2\} \|[\s\S]*?\\right\)/g,
    'f_k(x) = \\frac{1}{(2\\pi)^{p/2} |\\Sigma_k|^{1/2}} \\exp\\left( -\\frac{1}{2} (x - \\mu_k)^T \\Sigma_k^{-1} (x - \\mu_k) \\right)'
  );
  
  // Slide 49 takeaway 3
  t = t.replace(
    /-\\frac\{1\}\{2\} d_\{[\s\S]*?\\mu_k\)/g,
    '-\\frac{1}{2} d_{\\Sigma_k}^2(x, \\mu_k)'
  );

  // Slide 51 takeaways
  t = t.replace(/\\hat\{\s*\}\_k/g, '\\hat{\\Sigma}_k');
  t = t.replace(/\\hat\{\s*\}/g, '\\hat{\\Sigma}');
  
  return t;
});
