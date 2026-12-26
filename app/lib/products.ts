export type Product = {
  slug: string
  name: string
  category: string
  summary: string
  description: string
  image: string
  grades: string[]
  packing: string[]
  uses: string[]
  specs: string[]
}

export const products: Product[] = [
  {
    slug: 'pink-salt-fine',
    name: 'Pink Salt Fine',
    category: 'Edible salt',
    summary: 'Fine food-grade pink salt for retail jars, shakers, bakeries, and food processing.',
    description:
      'Fine pink salt packed in Pakistan for grocery brands, bakeries, and food plants. Grain, moisture, and packing are confirmed before a written quotation is issued.',
    image: '/images/products/pink-fine.jpg',
    grades: ['Fine powder', 'Extra fine', 'Free-flow table salt'],
    packing: ['100 g to 1 kg retail packs', 'Jars and shakers', '25 kg food-grade bags'],
    uses: ['Retail grocery', 'Bakeries', 'Food processing'],
    specs: ['Origin: Pakistan Salt Range', 'Colour: light to deep pink', 'Use: edible / food grade'],
  },
  {
    slug: 'pink-salt-granule',
    name: 'Pink Salt Granule',
    category: 'Edible salt',
    summary: 'Granular pink salt for grinders, food service, and bulk re-packing lines.',
    description:
      'Granule pink salt for grinders, restaurants, and packers. Buyers can request a grain window, bag mark, and private-label pouch with the inquiry.',
    image: '/images/products/pink-granule.jpg',
    grades: ['1–2 mm', '2–3 mm', '3–5 mm'],
    packing: ['Grinder bottles', 'Stand-up pouches', '25 kg bags and jumbo bags'],
    uses: ['Grinders', 'HoReCa', 'Private label'],
    specs: ['Origin: Pakistan Salt Range', 'Grade: edible granule', 'Packing: retail or bulk'],
  },
  {
    slug: 'black-salt-fine',
    name: 'Black Salt Fine',
    category: 'Edible salt',
    summary: 'Fine black salt for seasoning blends, chaat mixes, and specialty retail.',
    description:
      'Fine black salt for spice brands and food service. Colour, aroma, and packing are confirmed against the buyer sample or specification.',
    image: '/images/products/black-fine.jpg',
    grades: ['Fine powder', 'Table fine'],
    packing: ['Retail pouches', 'Jars', 'Bulk bags'],
    uses: ['Spice blends', 'Food service', 'Retail'],
    specs: ['Type: edible black salt', 'Form: fine', 'Packing: retail or bulk'],
  },
  {
    slug: 'black-salt-granule',
    name: 'Black Salt Granule',
    category: 'Edible salt',
    summary: 'Granular black salt for grinders, wholesale packs, and food-service kitchens.',
    description:
      'Granule black salt for buyers who need a coarser grind. Quantity, bag size, and destination port are confirmed on the quotation.',
    image: '/images/products/black-granule.jpg',
    grades: ['Medium granule', 'Coarse granule'],
    packing: ['Pouches', '25 kg bags', 'Private-label cartons'],
    uses: ['Grinders', 'Wholesale', 'Food service'],
    specs: ['Type: edible black salt', 'Form: granule', 'Supply: wholesale lots'],
  },
  {
    slug: 'rock-salt-lumps',
    name: 'Pink Rock Salt Lumps',
    category: 'Edible salt',
    summary: 'Natural rock salt lumps for grinders, industrial use, and bulk container loads.',
    description:
      'Rock salt lumps supplied for re-packing, grinders, and bulk buyers. Size mix and bag weight are agreed before loading.',
    image: '/images/products/rock-lumps.jpg',
    grades: ['Small lumps', 'Mixed lumps', 'Selected pieces'],
    packing: ['25 kg bags', '50 kg bags', 'Container loads'],
    uses: ['Grinders', 'Re-packing', 'Bulk import'],
    specs: ['Form: natural lumps', 'Supply: bulk', 'Origin: Pakistan'],
  },
  {
    slug: 'natural-salt-lamp',
    name: 'Natural Shape Salt Lamp',
    category: 'Salt lamps',
    summary: 'Natural crystal lamps in mixed weights, fitted on wooden bases for wholesale and gift programs.',
    description:
      'Hand-selected natural salt lamps for home, spa, and gift buyers. Each lot is checked for cracks, base fit, bulb fitting, and carton strength.',
    image: '/images/products/lamp-natural.jpg',
    grades: ['2–3 kg', '3–5 kg', '5–7 kg', '7 kg and above'],
    packing: ['Individual gift boxes', 'Export cartons with dividers', 'Private-label sleeves'],
    uses: ['Home decor', 'Spa retail', 'Gift wholesale'],
    specs: ['Shape: natural', 'Base: wood', 'Fitting: cord and bulb as agreed'],
  },
  {
    slug: 'usb-salt-lamp',
    name: 'USB Salt Lamp',
    category: 'Salt lamps',
    summary: 'Compact USB salt lamps for desks, retail gift sets, and hotel amenity programs.',
    description:
      'Small USB lamps for buyers who need a lighter gift SKU. Shape, cable, and box print can follow the private-label brief.',
    image: '/images/products/lamp-usb.jpg',
    grades: ['Natural mini', 'Bowl shape', 'Globe shape'],
    packing: ['Colour boxes', 'Master cartons', 'Private-label sleeves'],
    uses: ['Gift retail', 'Office decor', 'Hotel shops'],
    specs: ['Power: USB', 'Size: compact', 'Use: decor and gift'],
  },
  {
    slug: 'basket-salt-lamp',
    name: 'Basket Salt Lamp',
    category: 'Salt lamps',
    summary: 'Salt crystal chunks in metal or wooden baskets for warm ambient lighting.',
    description:
      'Basket lamps packed for decor wholesalers. Basket finish, crystal mix, and carton count are confirmed with the order.',
    image: '/images/products/lamp-basket.jpg',
    grades: ['Wooden basket', 'Metal basket', 'Mixed crystal fill'],
    packing: ['Inner boxes', 'Export cartons', 'Palletized loads'],
    uses: ['Home decor', 'Spa retail', 'Hospitality'],
    specs: ['Type: basket lamp', 'Fill: salt crystals', 'Packing: export cartons'],
  },
  {
    slug: 'fancy-shape-lamp',
    name: 'Fancy Shape Salt Lamp',
    category: 'Salt lamps',
    summary: 'Carved salt lamps in shapes such as pyramid, globe, heart, and fire bowl.',
    description:
      'Fancy carved lamps for gift and decor programs. Design mix, weight range, and private-label box can be listed in the inquiry.',
    image: '/images/products/lamp-fancy.jpg',
    grades: ['Pyramid', 'Globe', 'Heart', 'Fire bowl', 'Cylinder'],
    packing: ['Gift boxes', 'Export cartons', 'Mixed design cartons'],
    uses: ['Gift wholesale', 'Decor retail', 'Seasonal programs'],
    specs: ['Shape: carved / fancy', 'Finish: natural salt', 'Supply: mixed or single design'],
  },
  {
    slug: 'tealight-holder',
    name: 'Tea Light Candle Holder',
    category: 'Candle holders',
    summary: 'Natural and carved salt tealight holders for decor ranges and seasonal gift programs.',
    description:
      'Salt tealight holders selected for shape and stability. Mixed cartons or single-SKU programs are available for wholesale buyers.',
    image: '/images/products/tealight.jpg',
    grades: ['Natural', 'Heart', 'Apple', 'Diamond', 'Carved'],
    packing: ['Inner boxes', 'Export cartons', 'Private-label stickers'],
    uses: ['Home decor', 'Hospitality', 'Gift wholesale'],
    specs: ['Type: tealight holder', 'Material: pink salt', 'Supply: mixed designs'],
  },
  {
    slug: 'pillar-candle-holder',
    name: 'Pillar Candle Holder',
    category: 'Candle holders',
    summary: 'Heavier salt holders for pillar candles, spa rooms, and hospitality tables.',
    description:
      'Pillar holders packed for decor and hotel buyers. Size, finish, and carton protection are confirmed before production.',
    image: '/images/products/pillar-holder.jpg',
    grades: ['Small pillar', 'Medium pillar', 'Natural chunk'],
    packing: ['Protective wrap', 'Export cartons', 'Private-label labels'],
    uses: ['Hospitality', 'Spa rooms', 'Home decor'],
    specs: ['Type: pillar holder', 'Material: salt', 'Use: decor lighting'],
  },
  {
    slug: 'salt-tiles',
    name: 'Salt Tiles',
    category: 'Tiles and slabs',
    summary: 'Cut salt tiles for spa walls, salt rooms, and interior feature panels.',
    description:
      'Pink salt tiles cut to agreed sizes. Thickness, finish, and crate packing are confirmed against the project drawing before production.',
    image: '/images/products/salt-tiles.jpg',
    grades: ['Standard tiles', 'Backlit tiles', 'Custom sizes'],
    packing: ['Foam-lined crates', 'Palletized export loads', 'Project-wise labeling'],
    uses: ['Salt rooms', 'Spa interiors', 'Feature walls'],
    specs: ['Form: cut tiles', 'Use: wellness interiors', 'Packing: crates'],
  },
  {
    slug: 'salt-bricks',
    name: 'Salt Bricks',
    category: 'Tiles and slabs',
    summary: 'Salt bricks for feature walls, sauna rooms, and decorative partitions.',
    description:
      'Salt bricks supplied for project buyers. Size, edge finish, and crate marks follow the confirmed drawing and quantity.',
    image: '/images/products/salt-bricks.jpg',
    grades: ['Standard bricks', 'Thick bricks', 'Custom cuts'],
    packing: ['Crates', 'Pallets', 'Project labels'],
    uses: ['Salt rooms', 'Feature walls', 'Sauna spaces'],
    specs: ['Form: bricks', 'Use: construction / wellness', 'Supply: project lots'],
  },
  {
    slug: 'cooking-slabs',
    name: 'Cooking Slabs and Plates',
    category: 'Tiles and slabs',
    summary: 'Food-safe salt plates and blocks for serving, grilling, and table presentation.',
    description:
      'Cooking slabs and serving plates for restaurants and retail kitchen lines. Size, edge finish, tray option, and care cards can follow the buyer’s brand.',
    image: '/images/products/cooking-slabs.jpg',
    grades: ['Serving plates', 'Grill blocks', 'Slabs with tray'],
    packing: ['Protective wrap', 'Printed care insert', 'Master export cartons'],
    uses: ['Restaurants', 'Kitchen retail', 'Gift sets'],
    specs: ['Use: food serving', 'Form: plate or block', 'Packing: protected cartons'],
  },
  {
    slug: 'bath-salt',
    name: 'Bath and Spa Salt',
    category: 'Bath and wellness',
    summary: 'Coarse bath crystals for spa brands, hotel amenities, and wellness retail.',
    description:
      'Bath-grade pink salt for soaks, scrubs, and spa amenities. Grain size and packing can follow the buyer’s filling line.',
    image: '/images/products/bath-salt.jpg',
    grades: ['Coarse crystals', 'Medium grain', 'Fine soak salt'],
    packing: ['Jars and pouches', 'Bulk bags', 'Hotel amenity packs'],
    uses: ['Spa retail', 'Hotel amenities', 'Wellness brands'],
    specs: ['Use: bath and spa', 'Form: crystals or grain', 'Private label: available'],
  },
  {
    slug: 'massage-stone',
    name: 'Salt Massage Stone',
    category: 'Bath and wellness',
    summary: 'Smooth salt stones for spa massage menus and wellness gift sets.',
    description:
      'Salt massage stones packed for spa distributors. Shape, polish, and box style are confirmed with the order.',
    image: '/images/products/massage-stone.jpg',
    grades: ['Oval stone', 'Flat stone', 'Gift-set pair'],
    packing: ['Pouches', 'Gift boxes', 'Export cartons'],
    uses: ['Spas', 'Wellness retail', 'Gift sets'],
    specs: ['Use: massage / spa', 'Material: salt', 'Packing: retail or bulk'],
  },
  {
    slug: 'salt-shot-glasses',
    name: 'Salt Shot Glasses',
    category: 'Bath and wellness',
    summary: 'Carved salt shot glasses for hospitality, gift retail, and table service.',
    description:
      'Salt shot glasses for restaurants and gift buyers. Size, set count, and care insert can follow the private-label brief.',
    image: '/images/products/shot-glasses.jpg',
    grades: ['Single glass', 'Set of 2', 'Set of 4'],
    packing: ['Gift boxes', 'Protective cartons', 'Private-label sleeves'],
    uses: ['Hospitality', 'Gift retail', 'Table service'],
    specs: ['Form: carved glass', 'Use: serving', 'Packing: gift or bulk'],
  },
  {
    slug: 'animal-lick',
    name: 'Animal Lick Salt',
    category: 'Animal lick',
    summary: 'Natural salt licks for livestock programs, farms, and agricultural distributors.',
    description:
      'Compressed or natural salt licks packed for farm supply. Weight, hole type, rope option, and carton count are confirmed with the order.',
    image: '/images/products/animal-lick.jpg',
    grades: ['Natural lick', 'Pressed lick', 'Rope or hole options'],
    packing: ['Individual wrap', 'Export cartons', 'Pallet loads'],
    uses: ['Livestock farms', 'Agri distributors', 'Feed programs'],
    specs: ['Use: animal lick', 'Form: block or natural', 'Supply: bulk / container'],
  },
  {
    slug: 'bulk-industrial',
    name: 'Bulk and Container Salt',
    category: 'Bulk supply',
    summary: 'Bulk pink salt for re-packing plants, distributors, and full-container programs.',
    description:
      'Bulk supply for buyers who pack under their own brand. Loading plan, bag marks, and documents follow the confirmed purchase order.',
    image: '/images/products/bulk.jpg',
    grades: ['Food bulk', 'Bath bulk', 'Industrial lots'],
    packing: ['25 kg bags', 'Jumbo bags', 'Container loads'],
    uses: ['Re-packers', 'Distributors', 'Importers'],
    specs: ['Supply: bulk', 'Load: bags or container', 'Docs: export paperwork'],
  },
  {
    slug: 'private-label-packs',
    name: 'Private Label Retail Packs',
    category: 'Private label',
    summary: 'Pouches, jars, grinders, and gift boxes packed under the buyer’s brand.',
    description:
      'Private-label packing for edible salt, bath salt, and gift items. Artwork, fill weight, barcode, and carton marks are confirmed before production.',
    image: '/images/products/private-label.jpg',
    grades: ['Pouches', 'Jars and grinders', 'Gift boxes'],
    packing: ['Retail-ready packs', 'Labelled cartons', 'Palletized loads'],
    uses: ['Retail brands', 'Importers', 'Distributors'],
    specs: ['Service: private label', 'Artwork: buyer supplied', 'Packing: retail ready'],
  },
]

export const productCategories = [
  {
    title: 'Edible Pink Salt',
    text: 'Pink and black salt in fine and granule grades, plus rock salt lumps. Bulk bags, pouches, jars, and grinders.',
    href: '/products?q=salt',
    image: '/images/categories/edible-salt.jpg',
    badge: 'MOQ from 25 tons (bulk)',
  },
  {
    title: 'Salt Lamps',
    text: 'Natural, fancy-shape, USB, and basket lamps for wholesale, spa retail, and gift programs.',
    href: '/products?q=lamp',
    image: '/images/categories/salt-lamp.jpg',
    badge: 'MOQ from 100 pcs per design',
  },
  {
    title: 'Tea Light Candle Holders',
    text: 'Natural and carved salt holders for home decor, hospitality, and seasonal gift lines.',
    href: '/products?q=candle',
    image: '/images/categories/candle-holder.jpg',
    badge: 'Mixed designs per container',
  },
  {
    title: 'Salt Tiles, Bricks and Cooking Slabs',
    text: 'Tiles and bricks for salt rooms and walls, plus food-grade cooking slabs and serving plates.',
    href: '/products?q=tile',
    image: '/images/categories/salt-tiles.jpg',
    badge: 'MOQ from 1,000 pcs',
  },
  {
    title: 'Animal Lick Salt',
    text: 'Natural mineral lick salt for livestock, on rope or in blocks, packed for bulk shipment.',
    href: '/products?q=lick',
    image: '/images/categories/animal-lick.jpg',
    badge: 'Bulk / container loads',
  },
  {
    title: 'Bath and Wellness',
    text: 'Massage stones, bath salt, shot glasses, and spa items, with private-label packing available.',
    href: '/products?q=bath',
    image: '/images/categories/bath-wellness.jpg',
    badge: 'Private label available',
  },
]

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug)
}
