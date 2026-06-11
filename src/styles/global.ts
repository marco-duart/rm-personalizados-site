import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap');

  *, *::before, *::after { box-sizing: border-box; }
  * { margin: 0; padding: 0; }

  html, body, #root { min-height: 100%; }

  body {
    font-family: ${({ theme }) => theme.fonts.body};
    background: ${({ theme }) => theme.colors.cream};
    color: ${({ theme }) => theme.colors.darkBrown};
    -webkit-font-smoothing: antialiased;
    line-height: 1.5;
  }

  h1, h2, h3, h4 {
    font-family: ${({ theme }) => theme.fonts.heading};
    color: ${({ theme }) => theme.colors.darkBrown};
    line-height: 1.2;
  }

  button { font-family: inherit; cursor: pointer; border: none; background: none; }
  a { color: inherit; text-decoration: none; }
  img { max-width: 100%; display: block; }
  input, textarea, select { font-family: inherit; }
`;
