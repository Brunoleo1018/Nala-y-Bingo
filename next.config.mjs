/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      // Cuando conectes Supabase Storage, agrega aquí tu dominio de proyecto:
      // { protocol: 'https', hostname: '<tu-proyecto>.supabase.co' },
    ],
  },
};

export default nextConfig;
