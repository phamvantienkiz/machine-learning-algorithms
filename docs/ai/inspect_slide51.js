const fs = require('fs');
const d = fs.readFileSync('BT2_Gaussian-Naive_Bayes-LDA-QDA-classifiers/view/data/discriminant-data.js', 'utf8');
const lines = d.split('\n');

for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('"slide_number": 51')) {
        console.log(lines.slice(i + 50, i + 85).join('\n'));
        break;
    }
}
