const fs = require('fs');
const path = require('path');

const teachersDir = path.join(__dirname, '..', 'public', 'images', 'teachers');
const directorsDir = path.join(__dirname, '..', 'public', 'images', 'managingDirectors');

// Mapping from target clean URL-safe name to the source file name
const teacherCopies = {
  // Female Faculty
  'sosan-panah.jpeg': 'Sosan Panah (.jpeg',
  'maryam.jpeg': 'Maryam .jpeg',
  'saima-ghaznavi.jpeg': 'Saima Ghaznavi .jpeg',
  'zuhal-shujahe.jpeg': 'Zuhal Shujahe .jpeg',
  'fatima-mubeen.jpeg': 'Fatima Mubeen .jpeg',
  'maryam-ali.jpeg': 'Maryam Ali (.jpeg',

  // Male Faculty
  'sami-ullah.jpeg': 'sami Ullah.jpeg',
  'iqrar-shinwari.jpeg': 'Iqrar Shinwari (.jpeg',
  'hasnain-khan.jpeg': 'Hasnain Khan .jpeg',
  'noman-shinwari.jpeg': 'Noman Shinwari .jpeg',
  'riaz-ali.jpeg': 'Riaz Ali .jpeg',
  'muhammad-asif.jpeg': 'Muhammad Asif .jpeg',
  'bakhtyar-ali.jpeg': 'Bakhtyar Ali .jpeg',
  'muhammad-amir.jpeg': 'Muhammad Amir .jpeg',
  'rehan-ahmad.jpeg': 'Rehan Ahmad.jpeg',
  'noor-ullah.jpeg': 'Noor Ullah .jpeg',
  'gul-sher.jpeg': 'Gul Sher .jpeg',
  'shabir-hussain.jpeg': 'Shabir Hussain .jpeg',
  'sirat-sadat.jpeg': 'Sirat Sadat (.jpeg',
  'asad-ullah.jpeg': 'Asad Ullah .jpeg',
  'hasnain-afridi.jpeg': 'Hasnain Afridi .jpeg',
  'jasim-khan.jpeg': 'Jasim Khan jpeg.jpeg',
  'anas-shinwari.jpeg': 'Anas Shinwari .jpeg',
};

for (const [cleanName, rawName] of Object.entries(teacherCopies)) {
  const src = path.join(teachersDir, rawName);
  const dst = path.join(teachersDir, cleanName);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dst);
    console.log(`Copied: ${rawName} -> ${cleanName} (${fs.statSync(dst).size} bytes)`);
  } else {
    console.error(`Source not found: ${rawName}`);
  }
}

// Copy Tayyab Khan and Shahid Islam from instructors directory
const instructorsDir = path.join(__dirname, '..', 'public', 'instructors');
const instructorCopies = {
  'tayyab-khan.jpeg': 'tayyab10.jpeg',
  'shahid-islam.jpeg': 'Shahid11.jpeg',
};
for (const [cleanName, rawName] of Object.entries(instructorCopies)) {
  const src = path.join(instructorsDir, rawName);
  const dst = path.join(teachersDir, cleanName);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dst);
    console.log(`Copied instructor: ${rawName} -> ${cleanName} (${fs.statSync(dst).size} bytes)`);
  } else {
    console.error(`Instructor source not found: ${rawName}`);
  }
}

// Directors
const directorCopies = {
  'rahmat-ullah.jpeg': 'Rahmat Ullah - Managing Director1.jpeg',
  'hayat-ullah.jpeg': 'Hayat Ullah - Assistant Directo3.jpeg',
  'nasr-ullah.jpeg': 'Nasr Ullah .jpeg',
  'wilayat-wali.jpeg': 'walayat khan.jpeg',
};

for (const [cleanName, rawName] of Object.entries(directorCopies)) {
  const src = path.join(directorsDir, rawName);
  const dst = path.join(directorsDir, cleanName);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dst);
    console.log(`Copied director: ${rawName} -> ${cleanName} (${fs.statSync(dst).size} bytes)`);
  } else {
    console.error(`Director source not found: ${rawName}`);
  }
}

console.log('Finished normalizing all image filenames!');
