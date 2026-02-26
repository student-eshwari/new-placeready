import React from 'react';

export function PromptBox({ content, placeholder = 'Paste or type prompt here...' }) {
  return (
    <div className="prompt-box">
      {content || placeholder}
    </div>
  );
}
