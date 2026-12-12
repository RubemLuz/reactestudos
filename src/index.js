import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

// Codigo antigo:
// import ReactDOM from 'react-dom';
// ReactDOM.render(<App />, document.getElementById('root'));
// Essa API fazia a montagem usando a raiz legada. No React 18 ela foi
// descontinuada; no React 19 foi removida, por isso render nao e uma funcao.

// Codigo atual: createRoot cria explicitamente a raiz React no elemento #root.
// Depois, root.render monta o App nessa raiz, como substituto da API antiga.
const root = createRoot(document.getElementById('root'));
root.render(<App />);