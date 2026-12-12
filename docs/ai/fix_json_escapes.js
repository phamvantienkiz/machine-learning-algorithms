const fs = require('fs');
const path = require('path');

function fixFile() {
    const filePath = path.join(__dirname, '../../BT2_Gaussian-Naive_Bayes-LDA-QDA-classifiers/view/data/discriminant-data.js');
    let content = fs.readFileSync(filePath, 'utf8');

    // In raw text, JSON strings must have \\hat and \\Sigma
    // Let's replace any single backslash before hat, Sigma, det, mathcal with double backslash if needed
    // First let's fix line 706 specifically
    content = content.replace(/\\hat\{\\Sigma\}_k/g, () => '\\\\hat{\\\\Sigma}_k');
    content = content.replace(/\\hat\{\\\\Sigma\}_k/g, () => '\\\\hat{\\\\Sigma}_k');
    content = content.replace(/\\\\hat\{\\Sigma\}_k/g, () => '\\\\hat{\\\\Sigma}_k');

    // Fix other replacements in discriminant-data.js:
    content = content.replace(/\\Sigma_k\^\{-1\}/g, () => '\\\\Sigma_k^{-1}');
    content = content.replace(/d_\{(\\Sigma_k|\\\\Sigma_k)\}\^2/g, () => 'd_{\\\\Sigma_k}^2');
    content = content.replace(/\\mathcal\{N\}\(\\mu_k, \\Sigma_k\)/g, () => '\\\\mathcal{N}(\\\\mu_k, \\\\Sigma_k)');
    content = content.replace(/\\det\(\\Sigma_k\)/g, () => '\\\\det(\\\\Sigma_k)');
    content = content.replace(/\\hat\{\\Sigma\}/g, () => '\\\\hat{\\\\Sigma}');

    fs.writeFileSync(filePath, content, 'utf8');
    console.log('Fixed discriminant-data.js');
}

fixFile();
