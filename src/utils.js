// Parse a JSON question array from raw AI output (strips markdown fences)
export function parseQuestions(raw) {
  let text = raw.replace(/```json\s*/gi, "").replace(/```\s*/gi, "").trim();
  const start = text.indexOf("[");
  const end = text.lastIndexOf("]");
  if (start !== -1 && end !== -1 && end > start) {
    text = text.slice(start, end + 1);
  }
  const parsed = JSON.parse(text);
  return Array.isArray(parsed) ? parsed : parsed.questions || parsed.quiz || [];
}

// Read a file as base64 (used for PDFs)
export function readFileBase64(f) {
  return new Promise((res, rej) => {
    const reader = new FileReader();
    reader.onload = (e) => res(e.target.result.split(",")[1]);
    reader.onerror = rej;
    reader.readAsDataURL(f);
  });
}

// Read a file as plain UTF-8 text
export function readFilePlainText(f) {
  return new Promise((res, rej) => {
    const reader = new FileReader();
    reader.onload = (e) => res(e.target.result);
    reader.onerror = rej;
    reader.readAsText(f, "UTF-8");
  });
}

// Human-readable file size
export function formatBytes(b) {
  if (b < 1024) return b + " B";
  if (b < 1048576) return (b / 1024).toFixed(1) + " KB";
  return (b / 1048576).toFixed(1) + " MB";
}
