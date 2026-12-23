const fs = require('fs');
const path = require('path');

const targetDir = path.join(__dirname, '..', 'public', 'instructors');
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

// Check candidate sources
const candidateSources = [
  'D:\\snpw Educational projct Next jx\\public\\images\\instructors',
  'D:\\New spnw Nextjs roject\\my-app\\public\\instructors  images',
  'C:\\Users\\dell\\.gemini\\antigravity-ide\\brain\\b53ab3de-779d-447a-9906-fb76fba0c8f1\\.tempmediaStorage'
];

let source = null;
for (const cand of candidateSources) {
  if (fs.existsSync(cand)) {
    source = cand;
    break;
  }
}

console.log('Using source:', source);

if (source && source.includes('tempmediaStorage')) {
  const map = {
    'sami1.jpeg': 'media_1793079126805.jpg',
    'Iqrar3.jpeg': 'media_1793079141410.jpg',
    'Hasnain2.jpeg': 'media_1793079145823.jpg',
    'Raiz5.jpeg': 'media_1793079150263.jpg',
    'Asif6.jpeg': 'media_1793079155459.jpg',
    'Bakhtayar4.jpeg': 'media_1793079176571.jpg',
    'Noor8.jpeg': 'media_1793079182601.jpg',
    'tayyab10.jpeg': 'media_1793079191892.jpg',
    'Gulsher9.jpeg': 'media_1793079214452.jpg',
    'Shahid11.jpeg': 'media_1793079222716.jpg',
    'Hameed7.jpeg': 'media_1793079230983.jpg'
  };
  for (const [targetName, srcName] of Object.entries(map)) {
    const srcFile = path.join(source, srcName);
    const destFile = path.join(targetDir, targetName);
    if (fs.existsSync(srcFile)) {
      fs.copyFileSync(srcFile, destFile);
      console.log(`Copied ${targetName}`);
    }
  }
} else if (source) {
  const files = fs.readdirSync(source);
  for (const file of files) {
    fs.copyFileSync(path.join(source, file), path.join(targetDir, file));
    console.log(`Copied ${file}`);
  }
}

console.log('Resulting files in instructors:');
console.log(fs.readdirSync(targetDir));
