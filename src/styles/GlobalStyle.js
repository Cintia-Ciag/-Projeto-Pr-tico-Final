// src/styles/GlobalStyle.js
import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: Inter, system-ui, Avenir, Helvetica, Arial, sans-serif;
}

body {
    background-color: ${(props) => props.theme.background};
    color: ${(props) => props.theme.text};
    transition: all 0.3s ease; /* Animação suave ao trocar de tema */
    display: flex;
    justify-content: center;
    padding-top: 50px;
    min-height: 100vh;
}

button {
    cursor: pointer;
    border: none;
    border-radius: 4px;
    padding: 8px 12px;
    font-weight: bold;
    transition: opacity 0.2s;
}

button:hover {
    opacity: 0.8;
}
`;