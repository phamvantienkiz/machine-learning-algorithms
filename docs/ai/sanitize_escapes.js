const fs = require('fs');
const path = require('path');

function sanitizeJsonString(str) {
    // In raw string before JSON.parse, any backslash that is not followed by ", \, /, b, f, n, r, t, u
    // or an intentional escape should be \\
    // But since \f is valid JSON (form feed), \frac became form feed + rac in previous python scripts!
    // We already fixed \x0crac -> \\frac.
    // Let's replace any single \ before non-standard escape chars or 3 backslashes with 2 or 4.
    return str;
}

const discPath = path.join(__dirname, '../../BT2_Gaussian-Naive_Bayes-LDA-QDA-classifiers/view/data/discriminant-data.js');
let d = fs.readFileSync(discPath, 'utf8');

// Fix the \\\Sigma_k in line 1801 and any other \\\
d = d.replace(/\\\\\\Sigma/g, '\\\\Sigma');
d = d.replace(/\\Sigma/g, '\\\\Sigma');
// But ensure we didn't turn \\\\Sigma into \\\\\\Sigma:
d = d.replace(/\\\\\\\\Sigma/g, '\\\\Sigma');
d = d.replace(/\\\\\\Sigma/g, '\\\\Sigma');

// Fix \mu
d = d.replace(/([^\\])\\mu/g, '$1\\\\mu');
d = d.replace(/\\\\\\mu/g, '\\\\mu');

// Fix \hat
d = d.replace(/([^\\])\\hat/g, '$1\\\\hat');
d = d.replace(/\\\\\\hat/g, '\\\\hat');

// Fix \det
d = d.replace(/([^\\])\\det/g, '$1\\\\det');
d = d.replace(/\\\\\\det/g, '\\\\det');

// Fix \mathcal
d = d.replace(/([^\\])\\mathcal/g, '$1\\\\mathcal');
d = d.replace(/\\\\\\mathcal/g, '\\\\mathcal');

fs.writeFileSync(discPath, d, 'utf8');
console.log('Sanitized discriminant-data.js escapes');
