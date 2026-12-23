const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

async function cropAll() {
  const sheetPath = path.join(__dirname, '..', 'public', 'images', 'teachers_sheet.jpg');
  const metadata = await sharp(sheetPath).metadata();
  const W = metadata.width;
  const H = metadata.height;

  const destDirTeachers = path.join(__dirname, '..', 'public', 'images', 'teachers');
  const destDirDirectors = path.join(__dirname, '..', 'public', 'images', 'directors');

  if (!fs.existsSync(destDirTeachers)) fs.mkdirSync(destDirTeachers, { recursive: true });
  if (!fs.existsSync(destDirDirectors)) fs.mkdirSync(destDirDirectors, { recursive: true });

  // 1. Crop 5 Directors from teachers_sheet
  const dirY = Math.round(H * 0.287);
  const dirH = Math.round(H * 0.071);
  const dirW = Math.round(W * 0.152);
  const dirXList = [
    Math.round(W * 0.062),
    Math.round(W * 0.245),
    Math.round(W * 0.428),
    Math.round(W * 0.611),
    Math.round(W * 0.794)
  ];
  const dirNames = ['rehan-khan', 'faizan-ali', 'ayesha-khan', 'imran-shah', 'bilal-ahmad'];

  for (let i = 0; i < 5; i++) {
    await sharp(sheetPath)
      .extract({ left: dirXList[i], top: dirY, width: dirW, height: dirH })
      .toFile(path.join(destDirDirectors, `${dirNames[i]}.jpg`));
    console.log(`Cropped director ${dirNames[i]}`);
  }

  // 2. Crop 18 Teachers (3 rows x 6 cols)
  const tW = Math.round(W * 0.125);
  const tH = Math.round(H * 0.063);
  const tRowY = [
    Math.round(H * 0.513),
    Math.round(H * 0.642),
    Math.round(H * 0.763)
  ];
  const tColX = [
    Math.round(W * 0.060),
    Math.round(W * 0.212),
    Math.round(W * 0.364),
    Math.round(W * 0.518),
    Math.round(W * 0.665),
    Math.round(W * 0.817)
  ];

  const tNames = [
    // Row 1
    'sana-khan', 'usman-ali', 'ayesha-malik', 'bilal-ahmed', 'zara-khan', 'hamza-tariq',
    // Row 2
    'saira-farooq', 'fahad-khan', 'neelam-shah', 'asad-ullah', 'hina-gul', 'waqas-ahmad',
    // Row 3
    'rubina-khan', 'faisal-javed', 'tahira-bano', 'shahzad-ali', 'amina-riaz', 'kamran-khan'
  ];

  let idx = 0;
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 6; c++) {
      const name = tNames[idx++];
      await sharp(sheetPath)
        .extract({ left: tColX[c], top: tRowY[r], width: tW, height: tH })
        .toFile(path.join(destDirTeachers, `${name}.jpg`));
      console.log(`Cropped teacher ${name}`);
    }
  }

  console.log('Finished cropping all!');
}

cropAll().catch(console.error);
