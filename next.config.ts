import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // LangChain/LangGraph run in Node on the server; keep them out of the bundle
  serverExternalPackages: ["@langchain/langgraph", "@langchain/core", "@langchain/groq", "langsmith", "js-tiktoken"],
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
