const fs = require('fs');

const d = fs.readFileSync('BT2_Gaussian-Naive_Bayes-LDA-QDA-classifiers/view/data/discriminant-data.js', 'utf8');
const lines = d.split('\n');

function findLines(num) {
    for (let i = 0; i < lines.length; i++) {
        if (lines[i].includes('"slide_number": ' + num)) {
            console.log('=== Slide ' + num + ' ===');
            console.log(lines.slice(i, i + 65).join('\n'));
        }
    }
}

findLines(49);
findLines(51);
findLines(45);
findLines(53);
findLines(56);
