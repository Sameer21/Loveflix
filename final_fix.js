#!/usr/bin/env node

const fs = require('fs');
const path = 'd:/Loveflix/index.html';

let data = fs.readFileSync(path, 'utf8');

// Replace common mojibake sequences with real emojis.
// The “hearts” problem is caused by broken encoding where UTF-8 bytes
// get interpreted as Windows-1252 (mojibake like: â¤ï¸).
const fixes = {
  // Broken red heart variants
  'â¤ï¸': '❤️',
  'â¤': '❤️',

  // Common broken heart variants seen in this project
  'ðŸ’•': '❤️',
  'ðŸ’–': '💖',
  'ðŸ’—': '💗',
  'ðŸ’“': '💞',
  'ðŸ’': '💝',

  // Specific remaining mojibake reported in this project
  // (shown as ðŸ•)
  'ðŸ•': '2',

  // Other visible broken emoji sequences
  'ðŸ’«': '💫',
  'ðŸŽ': '💖',

  'ðŸŽ‚': '🌹',
  'ðŸŽ': '🌟',
  'ðŸŒ™': '🌙',
  'ðŸŒŸ': '💫',
  'ðŸŽµ': '🎵',
  'ðŸŽŠ': '🎊',
  'ðŸ’‘': '💘',
  'ðŸ’‹': '💋',

  'âœ¨': '✨',
  'ðŸ«': '💫',
  'ðŸŽ¬': '❤',

  // Video play/info/dashes mojibake we still see in markup
  'â–¶': '▶',
  'â„¹': 'ℹ',
  'â€¢': '•',
  'â†’': '→',
  'âœˆï¸': '🌈',

  'ðŸ‘€': '—',
  'â€': '—',
  'â€”': '—',

  // Easter-egg (bottom-right) remaining mojibake
  'ðŸ’Œ': '💌',

  // Specific remaining emoji
  'ðŸŒ±': '🌙',
};


for (const [bad, good] of Object.entries(fixes)) {
  data = data.split(bad).join(good);
}

fs.writeFileSync(path, data, 'utf8');
console.log('✅ Fixed mojibake emojis!');

