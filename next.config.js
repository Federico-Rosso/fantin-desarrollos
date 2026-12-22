/** @type {import('next').NextConfig} */
const nextConfig = {
  // Vercel sirve cada foto en el tamaño justo para la pantalla (antes se bajaban enteras).
  images: {
    formats: ['image/webp'],
    minimumCacheTTL: 2678400,
    remotePatterns: [{ protocol: 'https', hostname: 'hebbkx1anhila5yf.public.blob.vercel-storage.com' }],
  },
  async redirects() {
    return [
      {
        source: '/proyectos/fincas-ybarlucea',
        destination: '/proyectos/fincas-ibarlucea',
        permanent: true,
      },
    ]
  },
}

module.exports = nextConfig
