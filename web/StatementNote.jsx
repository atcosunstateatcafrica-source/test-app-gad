import DOMPurify from "dompurify";

// --- raw HTML from unsanitised values (GAD-025) ---

export function StatementNote({ note }) {
  return <div dangerouslySetInnerHTML={{ __html: note.body }} />;  // gad-expect: GAD-025
}

export function showMemo(el, memo) {
  el.innerHTML = memo.text;  // gad-expect: GAD-025
}

// --- compliant lookalikes: sanitised, literal, or plain text ---

export function StatementNoteSafe({ note }) {
  return <div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(note.body) }} />;  // compliant: sanitised
}

export function clearMemo(el) {
  el.innerHTML = "";  // compliant: literal
}

export function showMemoText(el, memo) {
  el.textContent = memo.text;  // compliant: text, not HTML
}

export function NotePlain({ note }) {
  return <div>{note.body}</div>;  // compliant: React escapes by default
}
