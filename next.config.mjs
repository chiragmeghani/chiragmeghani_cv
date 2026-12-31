/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pure static site: `next build` writes plain HTML/CSS/JS to `out/`
  output: "export",
  // Emit `blog/index.html` rather than `blog.html`, which GitHub Pages serves reliably
  trailingSlash: true,
};

export default nextConfig;
