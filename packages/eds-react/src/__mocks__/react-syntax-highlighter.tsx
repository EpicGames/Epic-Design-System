/**
 * Jest stand-in for `react-syntax-highlighter`.
 *
 * The real package depends on `refractor` v5, which is ESM-only and cannot be
 * parsed by ts-jest's CJS runtime. Tests do not exercise the actual prism
 * tokenizer — they only need the wrapper component to render its children
 * inside a `<pre><code class="language-X">…</code></pre>` structure with any
 * forwarded props, and to expose `registerLanguage` so callers can register
 * (mocked) language packs without throwing.
 */
import React from "react";

type SyntaxHighlighterProps = React.HTMLAttributes<HTMLPreElement> & {
  children?: React.ReactNode;
  language?: string;
  style?: unknown;
  wrapLongLines?: boolean;
  showLineNumbers?: boolean;
};

type PrismLightComponent = React.FC<SyntaxHighlighterProps> & {
  registerLanguage: (name: string, language: unknown) => void;
};

const PrismLightImpl: React.FC<SyntaxHighlighterProps> = ({
  children,
  language,
  // Strip these so they don't leak onto the DOM and trip React warnings.
  style: _style,
  wrapLongLines: _wrapLongLines,
  showLineNumbers: _showLineNumbers,
  ...rest
}) => (
  <pre {...rest}>
    <code className={language ? `language-${language}` : undefined}>
      {children}
    </code>
  </pre>
);

const PrismLight = PrismLightImpl as PrismLightComponent;
PrismLight.registerLanguage = () => {};

export { PrismLight };
export type { SyntaxHighlighterProps };

// Re-export PrismLight under common aliases used by the real package so any
// other test imports keep working.
export const Light = PrismLight;
export const Prism = PrismLight;
export default PrismLight;
