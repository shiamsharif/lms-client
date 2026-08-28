/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  experimental: {
    // Use the compiler API until Next.js CLI config parsing supports this build environment.
    useTypeScriptCli: false,
  },
};

export default nextConfig;
