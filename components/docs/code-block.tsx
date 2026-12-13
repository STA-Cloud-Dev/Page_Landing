'use client';

import { useState } from 'react';

export function DocCode({ value, language, label, en }: { value: string; language: string; label?: string; en: boolean }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');
  async function copy() {
    try { await navigator.clipboard.writeText(value); setState('copied'); }
    catch { setState('failed'); }
  }
  return <div className="docs-code">
    <div className="docs-code-heading">
      <span>{label || language}</span>
      <button type="button" onClick={copy} aria-label={`${en ? 'Copy' : 'Sao chép'} ${label || language}`}>
        {state === 'copied' ? (en ? 'Copied' : 'Đã chép') : state === 'failed' ? (en ? 'Select code to copy' : 'Chọn mã để chép') : (en ? 'Copy' : 'Sao chép')}
      </button>
    </div>
    <pre tabIndex={0} aria-label={label || language}><code>{value}</code></pre>
    <span className="sr-only" role="status">{state === 'copied' ? (en ? 'Code copied' : 'Đã sao chép mã') : ''}</span>
  </div>;
}
