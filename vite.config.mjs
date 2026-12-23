import { defineConfig } from "vite";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { App } from "./src/App.jsx";

export default defineConfig({
  base: "./",
  build: {
    outDir: "dist/client",
  },
  server: {
    host: "127.0.0.1",
    allowedHosts: ["terminal.local"],
  },
  plugins: [{
    name: "static-portfolio",
    transformIndexHtml(html) {
      return html.replace("<!-- portfolio -->", () => renderToStaticMarkup(createElement(App)));
    },
  }],
});
