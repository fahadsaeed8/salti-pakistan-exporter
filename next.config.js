/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/products/pink-salt-fine', destination: '/products/pink-table-salt-fine', permanent: false },
      { source: '/products/pink-salt-granule', destination: '/products/pink-table-salt-granule', permanent: false },
      { source: '/products/rock-salt-lumps', destination: '/products/pink-rock-salt-lumps', permanent: false },
      { source: '/products/natural-salt-lamp', destination: '/products/salt-lamp-natural', permanent: false },
      { source: '/products/usb-salt-lamp', destination: '/products/usb-salt-lamp-natural', permanent: false },
      { source: '/products/basket-salt-lamp', destination: '/products/salt-lamp-steel-basket', permanent: false },
      { source: '/products/fancy-shape-lamp', destination: '/products/salt-lamp-pyramid', permanent: false },
      { source: '/products/tealight-holder', destination: '/products/tealight-natural', permanent: false },
      { source: '/products/pillar-candle-holder', destination: '/products/tealight-natural', permanent: false },
      { source: '/products/salt-tiles', destination: '/products/salt-bricks-and-tiles', permanent: false },
      { source: '/products/salt-bricks', destination: '/products/salt-bricks-and-tiles', permanent: false },
      { source: '/products/cooking-slabs', destination: '/products/salt-cooking-tiles', permanent: false },
      { source: '/products/bath-salt', destination: '/products/bath-soap', permanent: false },
      { source: '/products/massage-stone', destination: '/products/salt-foot-detox', permanent: false },
      { source: '/products/salt-shot-glasses', destination: '/products/salt-shot-glass', permanent: false },
      { source: '/products/animal-lick', destination: '/products/animal-salt-lick', permanent: false },
    ]
  },
}

module.exports = nextConfig
