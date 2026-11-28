import {renderToString} from 'react-dom/server';
import {StrictMode} from 'react';
import App from './App';

/** Server entry: used by scripts/prerender.mjs to bake the page into index.html. */
export function render(): string {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
