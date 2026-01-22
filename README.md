# happy-dom apostrophe bug reproduction

Demonstrates a bug in happy-dom where `querySelector` fails to match attribute values containing apostrophes (single quotes) when the selector uses double quotes as delimiters, and vice versa.

## The bug

```javascript
document.body.innerHTML = `<label id="type d'activité-label">Label</label>`;

// This should find the label, but returns null
document.querySelector('[id="type d\'activité-label"]'); // null
```

This works correctly in all browsers (Chrome, Firefox, Safari).

## Run the reproduction

```bash
npm install
npm test
```

## Expected vs Actual

| Test | Expected | Actual |
|------|----------|--------|
| `[id="type d'activité-label"]` | ✅ FOUND | ❌ NOT FOUND |
| `[id='say "hello"']` | ✅ FOUND | ❌ NOT FOUND |
| `[id="simple"]` | ✅ FOUND | ✅ FOUND |
