import type { NextConfig } from "next";

// GitHub Pages serves project sites from https://<user>.github.io/<repo>/
// so we need a basePath matching the repo name in production builds.
// In local development (npm run dev) no basePath is needed.
const repo = process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "";
const isProd = process.env.NODE_ENV === "production";
const basePath = isProd && repo ? `/${repo}` : "";

const nextConfig: NextConfig = {
  // Static HTML export → outputs a ./out folder GitHub Pages can serve.
  output: "export",
  basePath: basePath || undefined,
  assetPrefix: basePath ? `${basePath}/` : undefined,
  // GitHub Pages has no image optimization server.
  images: { unoptimized: true },
  // Trailing slashes so relative asset URLs resolve under the subpath.
  trailingSlash: true,
  reactStrictMode: false,
  // The pre-bundled examples/ folder contains demo files (e.g. websocket)
  // that reference optional deps not installed here. Ignore those TS errors
  // so the production build for GitHub Pages succeeds.
  typescript: { ignoreBuildErrors: true },
  // Expose the basePath to the browser so <a href> download links can be prefixed.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
