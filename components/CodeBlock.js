import { useState } from 'react';
import { useTheme } from '@mui/material/styles';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { dark as darkTheme, prism as lightTheme } from 'react-syntax-highlighter/dist/esm/styles/prism';

export default function CodeBlock({ language, code }) {
  const theme = useTheme();
  const [copied, setCopied] = useState(false);

  const isDarkMode = theme.palette.mode === 'dark';
  const syntaxTheme = isDarkMode ? darkTheme : lightTheme;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // Fallback for browsers/contexts without the async clipboard API
      const textarea = document.createElement('textarea');
      textarea.value = code;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const displayLanguage = language || 'text';

  return (
    <div className="code-block">
      <div className="code-block-header">
        <span className="code-block-language">{displayLanguage}</span>
        <button
          type="button"
          className="code-copy-button"
          onClick={handleCopy}
        >
          {copied ? 'Copied!' : 'Copy code'}
        </button>
      </div>
      <SyntaxHighlighter
        language={displayLanguage}
        style={syntaxTheme}
        customStyle={{
          margin: 0,
          borderRadius: '0.5rem',
        }}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
}
