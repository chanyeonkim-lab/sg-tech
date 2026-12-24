/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/blog/2026-09-25-seoul-metro-tps-case",
        destination: "/portfolio/2026-09-25-seoul-metro-tps-case",
        permanent: true,
      },
      {
        source: "/blog/2026-09-24-songdo-sewage-pump-sus-panel",
        destination: "/portfolio/2026-09-24-songdo-sewage-pump-sus-panel",
        permanent: true,
      },
      {
        source: "/blog/2026-09-23-hanyang-univ-cafe-panel",
        destination: "/portfolio/2026-09-23-hanyang-univ-cafe-panel",
        permanent: true,
      },
      {
        source: "/blog/2026-09-08-pangyo-hyundai-restaurant-panel",
        destination: "/portfolio/2026-09-08-pangyo-hyundai-restaurant-panel",
        permanent: true,
      },
      {
        source: "/blog/2026-09-02-mokdong-drainage-pump-control-panel",
        destination: "/portfolio/2026-09-02-mokdong-drainage-pump-control-panel",
        permanent: true,
      },
    ];
  },
  webpack: (config) => {
    config.plugins.push(new VeliteBuildPlugin());
    return config;
  },
  async headers() {
    const securityHeaders = [
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      {
        key: "Permissions-Policy",
        value:
          "geolocation=(), microphone=(), camera=(), interest-cohort=(), payment=()",
      },
    ];

    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

class VeliteBuildPlugin {
  static started = false;
  apply(compiler) {
    compiler.hooks.beforeCompile.tapPromise("VeliteBuildPlugin", async () => {
      if (VeliteBuildPlugin.started) return;
      VeliteBuildPlugin.started = true;
      const dev = compiler.options.mode === "development";
      const { build } = await import("velite");
      await build({ watch: dev, clean: !dev });
    });
  }
}

export default nextConfig;
