const fs = require('fs');
const d = fs.readFileSync('BT2_Gaussian-Naive_Bayes-LDA-QDA-classifiers/view/data/discriminant-data.js', 'utf8');
const lines = d.split('\n');
for (let i = 700; i < 715; i++) {
    console.log(`${i}: ${lines[i]}`);
}
