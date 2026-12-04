/** Adapter: Anleitung als Textdatei speichern (Dateisystem + Speichern-Dialog). */
const fs = require('fs');

async function saveTxt({ dialog, win, content }) {
  const { filePath } = await dialog.showSaveDialog(win, {
    defaultPath: 'KnittingPattern.txt',
    filters: [{ name: 'Text files', extensions: ['txt'] }]
  });
  if (filePath) {
    fs.writeFileSync(filePath, content, 'utf8');
    return { saved: true, path: filePath };
  }
  return { saved: false };
}

module.exports = { saveTxt };
