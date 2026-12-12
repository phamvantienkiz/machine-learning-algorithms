const fs = require('fs');
const path = require('path');

const commands = [
    'hat', 'Sigma', 'mu', 'frac', 'mathcal', 'det', 'arg', 'max', 'min', 'sum',
    'exp', 'ln', 'times', 'mathbb', 'begin', 'end', 'quad', 'text', 'left', 'right',
    'cdot', 'dots', 'underbrace', 'equiv', 'ne', 'succ', 'in', 'to', 'pi', 'sqrt',
    'partial', 'ell', 'alpha', 'beta', 'lambda', 'theta', 'phi', 'psi', 'omega',
    'Delta', 'Gamma', 'Lambda', 'Phi', 'Psi', 'Omega', 'diag', 'cov', 'var', 'bold',
    'mathbf', 'boldsymbol', 'pmatrix', 'bmatrix', 'vmatrix', 'middle', 'prod',
    'int', 'limits', 'colon', 'approx', 'le', 'ge', 'leq', 'geq', 'sim', 'propto',
    'subset', 'cap', 'cup', 'setminus', 'mid', 'parallel', 'perp', 'top', 'bot',
    'nabla', 'infty', 'forall', 'exists', 'neg', 'lor', 'land', 'implies', 'iff'
];

function normalizeFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');

    // Remove any \a\arg\max or \\a\\arg\\max
    content = content.replace(/\\+a\\+arg\\+max/g, '\\\\arg\\\\max');

    // Normalize all LaTeX commands to exactly 2 backslashes in raw text
    for (const cmd of commands) {
        // Match 1 or more backslashes followed by the command, but make sure it's not preceded by another backslash
        const reg = new RegExp('\\\\+' + cmd + '(?![a-zA-Z])', 'g');
        content = content.replace(reg, '\\\\' + cmd);
    }

    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Normalized: ${filePath}`);
}

const dataDir = path.join(__dirname, '../../BT2_Gaussian-Naive_Bayes-LDA-QDA-classifiers/view/data');
['pca-data.js', 'classification-data.js', 'discriminant-data.js'].forEach(f => {
    normalizeFile(path.join(dataDir, f));
});
