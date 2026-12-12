const fs = require('fs');
const path = require('path');

function fixFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    const original = content;

    // 1. Fix \\a\\arg\\max or \a\arg\max
    content = content.replace(/\\a\\arg\\max/g, '\\arg\\max');
    content = content.replace(/\\\\a\\\\arg\\\\max/g, '\\\\arg\\\\max');

    // 2. Fix nested $ inside $ in known strings
    // In Slide 19: $\hat{$\Sigma$}_k$
    content = content.replace(/\$\\hat\{\$\\\\Sigma\$\}_k\$/g, '$\\hat{\\Sigma}_k$');
    content = content.replace(/\\hat\{\$\\\\Sigma\$\}_k/g, '\\hat{\\Sigma}_k');
    content = content.replace(/\\hat\{\$Sigma\$\}_k/g, '\\hat{\\Sigma}_k');

    // In Slide 49:
    content = content.replace(/\|\$\\\\Sigma_k\$\|\^\{1\/2\}/g, '|\\\\Sigma_k|^{1/2}');
    content = content.replace(/\$\\\\Sigma_k\$\^\{-1\}/g, '\\\\Sigma_k^{-1}');
    content = content.replace(/d_\{\$\\\\Sigma_k\$\}\^2/g, 'd_{\\\\Sigma_k}^2');
    content = content.replace(/\$\\\\mathcal\{N\}\(\$\\\\mu_k\$, \$\\\\Sigma_k\$\)\$/g, '$\\\\mathcal{N}(\\\\mu_k, \\\\Sigma_k)$');
    content = content.replace(/\|\$\\\\Sigma_k\$\|/g, '|\\\\Sigma_k|');
    content = content.replace(/\\det\(\$\\\\Sigma_k\$\)/g, '\\det(\\\\Sigma_k)');

    // In Slide 51:
    content = content.replace(/\$\\hat\{\$\\\\Sigma\$\}_k\$/g, '$\\hat{\\Sigma}_k$');
    content = content.replace(/\$\\hat\{\$\\\\Sigma\$\}\$/g, '$\\hat{\\Sigma}$');
    content = content.replace(/\\hat\{\$\\\\Sigma\$\}_k/g, '\\hat{\\Sigma}_k');
    content = content.replace(/\\hat\{\$\\\\Sigma\$\}/g, '\\hat{\\Sigma}');

    // General nested $ cleanup for $\Sigma...$
    content = content.replace(/\$\\\\Sigma_k\$/g, (match, offset) => {
        // If it occurs within an already opened $...$ we should check context
        return match;
    });

    if (content !== original) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Updated: ${filePath}`);
    } else {
        console.log(`No change: ${filePath}`);
    }
}

const dataDir = path.join(__dirname, '../../BT2_Gaussian-Naive_Bayes-LDA-QDA-classifiers/view/data');
['pca-data.js', 'classification-data.js', 'discriminant-data.js'].forEach(f => {
    fixFile(path.join(dataDir, f));
});
