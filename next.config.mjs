/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/legale", destination: "/legale/privacy", permanent: false },
      { source: "/app/impostazioni", destination: "/app/impostazioni/profilo", permanent: false },
      // Legacy B2B marketing → Competia carriera
      { source: "/richiedi-accesso", destination: "/inizia", permanent: true },
      { source: "/richiedi-accesso/grazie", destination: "/inizia/grazie", permanent: true },
      { source: "/prodotto", destination: "/", permanent: true },
      { source: "/prodotto/:path*", destination: "/guide", permanent: true },
    ];
  },
};

export default nextConfig;
