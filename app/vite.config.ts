import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

/**
 * 시안 묶음 미리 받기 — 공통 코드가 다 받아진 뒤에야 시안 코드를 요청하던 순서를 없앤다 (첫 화면 2초 · 2026-11-19).
 * 빌드 때 랜딩(LandingB) 묶음의 JS · CSS 파일 이름을 찾아 <link rel=modulepreload · stylesheet> 를 붙이는 짧은 스크립트를 head 에 넣는다 (시안 A 보관 뒤 2026-11-19).
 * CSS 는 preload 가 아니라 stylesheet 로 — Vite 가 같은 주소의 stylesheet 를 찾아 다시 받지 않음 (r2 2026-11-20).
 */
function preloadVariant(): Plugin {
  return {
    name: "bookself-preload-variant",
    apply: "build",
    transformIndexHtml: {
      order: "post",
      handler(html, ctx) {
        const find = (name: string) => {
          const c = Object.values(ctx.bundle ?? {}).find((x) => x.type === "chunk" && x.facadeModuleId?.replace(/\\/g, "/").endsWith(`/${name}.tsx`));
          if (!c || c.type !== "chunk") return null;
          return { js: `/${c.fileName}`, css: [...(c.viteMetadata?.importedCss ?? [])].map((f) => `/${f}`) };
        };
        const v = find("LandingB");
        if (!v) return html;
        const code = `(function(){var v=${JSON.stringify(v)},h=document.head,add=function(r,u,s){var l=document.createElement("link");l.rel=r;l.href=u;if(s)l.as=s;h.appendChild(l)};add("modulepreload",v.js);v.css.forEach(function(u){add("stylesheet",u)})})()`;
        return { html, tags: [{ tag: "script", children: code, injectTo: "head-prepend" }] };
      },
    },
  };
}

export default defineConfig({
  plugins: [react(), preloadVariant()],
  build: { rollupOptions: { output: { manualChunks: { three: ["three"] } } } },
});
