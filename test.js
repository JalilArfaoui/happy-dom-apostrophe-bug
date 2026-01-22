import { Window } from 'happy-dom';

const window = new Window();
const document = window.document;

console.log('=== happy-dom querySelector apostrophe bug ===\n');

console.log('Test 1: Apostrophe in double-quoted attribute value');
document.body.innerHTML = `
  <label id="type d'activité-label">Type d'activité</label>
  <input aria-labelledby="type d'activité-label" />
`;
const label = document.querySelector('[id="type d\'activité-label"]');
console.log('  Selector: [id="type d\'activité-label"]');
console.log('  Result:', label ? '✅ FOUND' : '❌ NOT FOUND (bug!)');
console.log('  Expected: ✅ FOUND\n');

console.log('Test 2: Double quote in single-quoted attribute value');
document.body.innerHTML = `<div id='say "hello"'></div>`;
const div = document.querySelector("[id='say \"hello\"']");
console.log("  Selector: [id='say \"hello\"']");
console.log('  Result:', div ? '✅ FOUND' : '❌ NOT FOUND (bug!)');
console.log('  Expected: ✅ FOUND\n');

console.log('Test 3: Simple ID (control test)');
document.body.innerHTML = `<div id="simple"></div>`;
const simple = document.querySelector('[id="simple"]');
console.log('  Selector: [id="simple"]');
console.log('  Result:', simple ? '✅ FOUND' : '❌ NOT FOUND');
console.log('  Expected: ✅ FOUND\n');

console.log('=== Summary ===');
const bugs = [label, div].filter(el => !el).length;
if (bugs > 0) {
  console.log(`❌ ${bugs} test(s) failed - bug confirmed`);
  process.exit(1);
} else {
  console.log('✅ All tests passed');
}
