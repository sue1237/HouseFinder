const fs = require('fs');
const path = require('path');

const src = path.join(__dirname, 'cq_house_merged.csv');
const dest = path.join(__dirname, 'public', 'cq_house_merged.csv');

try {
  fs.copyFileSync(src, dest);
  console.log('CSV copied successfully to public/');
} catch (err) {
  console.error('Failed to copy CSV:', err.message);
}
