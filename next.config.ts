import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // better-sqlite3 is a native binding — must not be bundled by Turbopack / webpack.
  serverExternalPackages: ["better-sqlite3"],
  // Ensure KB assets (YAML, Markdown, SQLite DB) are traced into the deployment bundle.
  outputFileTracingIncludes: {
    "/**/*": ["./kb/**/*"],
  },
};

export default nextConfig;
