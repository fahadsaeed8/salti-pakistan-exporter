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

type Draft = Omit<Product, 'description' | 'image'> & { description?: string }

function item(draft: Draft): Product {
  return {
    ...draft,
    description:
      draft.description ??
      `${draft.summary} Size, packing, quantity, and destination port are confirmed before a written quotation is issued.`,
    image: `/images/products/${draft.slug}.jpg`,
  }
}

const lampPacking = ['Individual boxes', 'Export cartons with dividers', 'Private-label sleeves']
const lampUses = ['Home decor', 'Spa retail', 'Gift wholesale']
const holderPacking = ['Inner boxes', 'Export cartons', 'Private-label stickers']
const holderUses = ['Home decor', 'Hospitality', 'Gift wholesale']

export const products: Product[] = [
  item({
    slug: 'pink-table-salt-fine',
    name: 'Pink Table Salt Fine',
    category: 'Edible salt',
    summary: 'Fine food-grade pink salt for retail jars, shakers, bakeries, and food processing.',
    grades: ['Fine powder', 'Extra fine', 'Free-flow table salt'],
    packing: ['100 g to 1 kg retail packs', 'Jars and shakers', '25 kg food-grade bags'],
    uses: ['Retail grocery', 'Bakeries', 'Food processing'],
    specs: ['Origin: Pakistan Salt Range', 'Colour: light to deep pink', 'Use: edible / food grade'],
  }),
  item({
    slug: 'pink-table-salt-granule',
    name: 'Pink Table Salt Granule',
    category: 'Edible salt',
    summary: 'Granular pink salt for grinders, food service, and bulk re-packing lines.',
    grades: ['1–2 mm', '2–3 mm', '3–5 mm'],
    packing: ['Grinder bottles', 'Stand-up pouches', '25 kg bags and jumbo bags'],
    uses: ['Grinders', 'HoReCa', 'Private label'],
    specs: ['Origin: Pakistan Salt Range', 'Grade: edible granule', 'Packing: retail or bulk'],
  }),
  item({
    slug: 'black-salt-fine',
    name: 'Black Salt Fine',
    category: 'Edible salt',
    summary: 'Fine black salt for seasoning blends, chaat mixes, and specialty retail.',
    grades: ['Fine powder', 'Table fine'],
    packing: ['Retail pouches', 'Jars', 'Bulk bags'],
    uses: ['Spice blends', 'Food service', 'Retail'],
    specs: ['Type: edible black salt', 'Form: fine', 'Packing: retail or bulk'],
  }),
  item({
    slug: 'black-salt-granule',
    name: 'Black Salt Granule',
    category: 'Edible salt',
    summary: 'Granular black salt for grinders, wholesale packs, and food-service kitchens.',
    grades: ['Medium granule', 'Coarse granule'],
    packing: ['Pouches', '25 kg bags', 'Private-label cartons'],
    uses: ['Grinders', 'Wholesale', 'Food service'],
    specs: ['Type: edible black salt', 'Form: granule', 'Supply: wholesale lots'],
  }),
  item({
    slug: 'pink-rock-salt-lumps',
    name: 'Pink Rock Salt Lumps',
    category: 'Edible salt',
    summary: 'Natural rock salt lumps for grinders, industrial use, and bulk container loads.',
    grades: ['Small lumps', 'Mixed lumps', 'Selected pieces'],
    packing: ['25 kg bags', '50 kg bags', 'Container loads'],
    uses: ['Grinders', 'Re-packing', 'Bulk import'],
    specs: ['Form: natural lumps', 'Supply: bulk', 'Origin: Pakistan'],
  }),
  item({
    slug: 'salt-lamp-cat',
    name: 'Salt Lamp Cat Figurine',
    category: 'Salt lamps',
    summary: 'Carved cat-shaped salt lamp for gift programs and decor wholesale.',
    grades: ['Small', 'Medium'],
    packing: lampPacking,
    uses: lampUses,
    specs: ['Shape: cat figurine', 'Base: wood', 'Fitting: cord and bulb as agreed'],
  }),
  item({
    slug: 'salt-lamp-dolphin',
    name: 'Salt Lamp Dolphin Figurine',
    category: 'Salt lamps',
    summary: 'Carved dolphin salt lamp for gift retail and seasonal decor ranges.',
    grades: ['Small', 'Medium'],
    packing: lampPacking,
    uses: lampUses,
    specs: ['Shape: dolphin figurine', 'Base: wood', 'Fitting: cord and bulb as agreed'],
  }),
  item({
    slug: 'salt-lamp-eagle',
    name: 'Salt Lamp Eagle Figurine',
    category: 'Salt lamps',
    summary: 'Carved eagle salt lamp for decor wholesalers and gift assortments.',
    grades: ['Small', 'Medium'],
    packing: lampPacking,
    uses: lampUses,
    specs: ['Shape: eagle figurine', 'Base: wood', 'Fitting: cord and bulb as agreed'],
  }),
  item({
    slug: 'salt-lamp-elephant',
    name: 'Salt Lamp Elephant Figurine',
    category: 'Salt lamps',
    summary: 'Carved elephant salt lamp for gift shops, spas, and wholesale cartons.',
    grades: ['Small', 'Medium'],
    packing: lampPacking,
    uses: lampUses,
    specs: ['Shape: elephant figurine', 'Base: wood', 'Fitting: cord and bulb as agreed'],
  }),
  item({
    slug: 'salt-lamp-rabbit',
    name: 'Salt Lamp Rabbit Figurine',
    category: 'Salt lamps',
    summary: 'Carved rabbit salt lamp for gift programs and home decor retail.',
    grades: ['Small', 'Medium'],
    packing: lampPacking,
    uses: lampUses,
    specs: ['Shape: rabbit figurine', 'Base: wood', 'Fitting: cord and bulb as agreed'],
  }),
  item({
    slug: 'salt-lamp-aroma-natural',
    name: 'Aroma Natural Shape Salt Lamp',
    category: 'Salt lamps',
    summary: 'Natural salt lamp with a top dish for aroma crystals and spa retail.',
    grades: ['2–3 kg', '3–5 kg'],
    packing: lampPacking,
    uses: ['Spa retail', 'Home decor', 'Wellness gifts'],
    specs: ['Shape: natural aroma', 'Top: crystal dish', 'Base: wood'],
  }),
  item({
    slug: 'salt-lamp-angel',
    name: 'Salt Lamp Angel Shape',
    category: 'Salt lamps',
    summary: 'Carved angel salt lamp for gift wholesale and seasonal programs.',
    grades: ['Small', 'Medium'],
    packing: lampPacking,
    uses: lampUses,
    specs: ['Shape: angel', 'Base: wood', 'Fitting: cord and bulb as agreed'],
  }),
  item({
    slug: 'salt-lamp-brick',
    name: 'Salt Lamp Brick Shape',
    category: 'Salt lamps',
    summary: 'Rectangular brick salt lamp for clean decor lines and hotel shops.',
    grades: ['Small', 'Medium', 'Large'],
    packing: lampPacking,
    uses: lampUses,
    specs: ['Shape: brick', 'Base: wood', 'Fitting: cord and bulb as agreed'],
  }),
  item({
    slug: 'salt-lamp-cylinder-ring',
    name: 'Salt Lamp Cylinder With Ring',
    category: 'Salt lamps',
    summary: 'Cylinder salt lamp with a carved ring for gift and decor assortments.',
    grades: ['Small', 'Medium'],
    packing: lampPacking,
    uses: lampUses,
    specs: ['Shape: cylinder with ring', 'Base: wood', 'Fitting: cord and bulb as agreed'],
  }),
  item({
    slug: 'salt-lamp-diamond',
    name: 'Salt Lamp Diamond Shape',
    category: 'Salt lamps',
    summary: 'Faceted diamond salt lamp for gift retail and decor wholesale.',
    grades: ['Small', 'Medium'],
    packing: lampPacking,
    uses: lampUses,
    specs: ['Shape: diamond', 'Base: wood', 'Fitting: cord and bulb as agreed'],
  }),
  item({
    slug: 'salt-lamp-egg',
    name: 'Salt Lamp Egg Shape',
    category: 'Salt lamps',
    summary: 'Egg-shaped salt lamp for compact gift boxes and spa shops.',
    grades: ['Small', 'Medium'],
    packing: lampPacking,
    uses: lampUses,
    specs: ['Shape: egg', 'Base: wood', 'Fitting: cord and bulb as agreed'],
  }),
  item({
    slug: 'salt-lamp-fire-bowl',
    name: 'Salt Lamp Fire Bowl Shape',
    category: 'Salt lamps',
    summary: 'Fire-bowl salt lamp filled with glowing crystal chunks.',
    grades: ['Small', 'Medium', 'Large'],
    packing: lampPacking,
    uses: lampUses,
    specs: ['Shape: fire bowl', 'Fill: salt chunks', 'Base: wood'],
  }),
  item({
    slug: 'salt-lamp-football',
    name: 'Salt Lamp Football Shape',
    category: 'Salt lamps',
    summary: 'Football-shaped salt lamp for gift and novelty decor programs.',
    grades: ['Small', 'Medium'],
    packing: lampPacking,
    uses: lampUses,
    specs: ['Shape: football', 'Base: wood', 'Fitting: cord and bulb as agreed'],
  }),
  item({
    slug: 'salt-lamp-globe',
    name: 'Salt Lamp Globe Shape',
    category: 'Salt lamps',
    summary: 'Round globe salt lamp for wholesale decor and gift cartons.',
    grades: ['Small', 'Medium', 'Large'],
    packing: lampPacking,
    uses: lampUses,
    specs: ['Shape: globe', 'Base: wood', 'Fitting: cord and bulb as agreed'],
  }),
  item({
    slug: 'salt-lamp-leaf-fire-bowl',
    name: 'Salt Lamp Leaf Fire Bowl',
    category: 'Salt lamps',
    summary: 'Leaf-shaped fire bowl lamp for spa retail and gift sets.',
    grades: ['Small', 'Medium'],
    packing: lampPacking,
    uses: lampUses,
    specs: ['Shape: leaf fire bowl', 'Fill: salt chunks', 'Base: wood'],
  }),
  item({
    slug: 'salt-lamp-mushroom',
    name: 'Salt Lamp Mushroom Shape',
    category: 'Salt lamps',
    summary: 'Mushroom-shaped salt lamp for gift wholesale and home decor.',
    grades: ['Small', 'Medium'],
    packing: lampPacking,
    uses: lampUses,
    specs: ['Shape: mushroom', 'Base: wood', 'Fitting: cord and bulb as agreed'],
  }),
  item({
    slug: 'salt-lamp-pearl',
    name: 'Salt Lamp Pearl Shape',
    category: 'Salt lamps',
    summary: 'Pearl-shaped salt lamp for compact gift and decor ranges.',
    grades: ['Small', 'Medium'],
    packing: lampPacking,
    uses: lampUses,
    specs: ['Shape: pearl', 'Base: wood', 'Fitting: cord and bulb as agreed'],
  }),
  item({
    slug: 'salt-lamp-pyramid',
    name: 'Salt Lamp Pyramid Shape',
    category: 'Salt lamps',
    summary: 'Pyramid salt lamp for gift cartons, spas, and decor retail.',
    grades: ['Small', 'Medium', 'Large'],
    packing: lampPacking,
    uses: lampUses,
    specs: ['Shape: pyramid', 'Base: wood', 'Fitting: cord and bulb as agreed'],
  }),
  item({
    slug: 'salt-lamp-rings-fire-bowl',
    name: 'Salt Lamp Rings Fire Bowl',
    category: 'Salt lamps',
    summary: 'Fire bowl salt lamp with carved rings for decor wholesale.',
    grades: ['Small', 'Medium'],
    packing: lampPacking,
    uses: lampUses,
    specs: ['Shape: rings fire bowl', 'Fill: salt chunks', 'Base: wood'],
  }),
  item({
    slug: 'salt-lamp-table',
    name: 'Salt Lamp Table Lamp Shape',
    category: 'Salt lamps',
    summary: 'Table-lamp shaped salt light for home decor and hotel shops.',
    grades: ['Small', 'Medium'],
    packing: lampPacking,
    uses: lampUses,
    specs: ['Shape: table lamp', 'Base: wood', 'Fitting: cord and bulb as agreed'],
  }),
  item({
    slug: 'salt-lamp-tear-drop',
    name: 'Salt Lamp Tear Drop Shape',
    category: 'Salt lamps',
    summary: 'Tear-drop salt lamp for gift retail and wholesale assortments.',
    grades: ['Small', 'Medium'],
    packing: lampPacking,
    uses: lampUses,
    specs: ['Shape: tear drop', 'Base: wood', 'Fitting: cord and bulb as agreed'],
  }),
  item({
    slug: 'salt-lamp-vase',
    name: 'Salt Lamp Vase Shape',
    category: 'Salt lamps',
    summary: 'Vase-shaped salt lamp for decor programs and gift boxes.',
    grades: ['Small', 'Medium'],
    packing: lampPacking,
    uses: lampUses,
    specs: ['Shape: vase', 'Base: wood', 'Fitting: cord and bulb as agreed'],
  }),
  item({
    slug: 'salt-lamp-white-cylinder',
    name: 'White Salt Lamp Cylinder Shape',
    category: 'Salt lamps',
    summary: 'White salt cylinder lamp for lighter decor ranges.',
    grades: ['Small', 'Medium'],
    packing: lampPacking,
    uses: lampUses,
    specs: ['Shape: white cylinder', 'Colour: white salt', 'Base: wood'],
  }),
  item({
    slug: 'salt-lamp-white-globe',
    name: 'White Salt Lamp Globe Shape',
    category: 'Salt lamps',
    summary: 'White salt globe lamp for gift and spa retail.',
    grades: ['Small', 'Medium'],
    packing: lampPacking,
    uses: lampUses,
    specs: ['Shape: white globe', 'Colour: white salt', 'Base: wood'],
  }),
  item({
    slug: 'salt-lamp-white-pyramid',
    name: 'White Salt Lamp Pyramid Shape',
    category: 'Salt lamps',
    summary: 'White salt pyramid lamp for wholesale decor cartons.',
    grades: ['Small', 'Medium'],
    packing: lampPacking,
    uses: lampUses,
    specs: ['Shape: white pyramid', 'Colour: white salt', 'Base: wood'],
  }),
  item({
    slug: 'salt-lamp-natural',
    name: 'Natural Shape Salt Lamp',
    category: 'Salt lamps',
    summary: 'Natural crystal lamps in mixed weights, fitted on wooden bases.',
    grades: ['2–3 kg', '3–5 kg', '5–7 kg', '7 kg and above'],
    packing: lampPacking,
    uses: lampUses,
    specs: ['Shape: natural', 'Base: wood', 'Fitting: cord and bulb as agreed'],
  }),
  item({
    slug: 'salt-lamp-steel-basket',
    name: 'Salt Lamp Steel Basket',
    category: 'Salt lamps',
    summary: 'Steel basket filled with glowing salt crystal chunks.',
    grades: ['Small basket', 'Large basket'],
    packing: lampPacking,
    uses: ['Home decor', 'Spa retail', 'Hospitality'],
    specs: ['Type: steel basket', 'Fill: salt crystals', 'Packing: export cartons'],
  }),
  item({
    slug: 'salt-lamp-white-natural',
    name: 'White Natural Shape Salt Lamp',
    category: 'Salt lamps',
    summary: 'Natural white salt lamp for lighter decor and gift programs.',
    grades: ['2–3 kg', '3–5 kg', '5–7 kg'],
    packing: lampPacking,
    uses: lampUses,
    specs: ['Shape: natural', 'Colour: white salt', 'Base: wood'],
  }),
  item({
    slug: 'salt-lamp-wooden-basket',
    name: 'Salt Lamp Wooden Basket',
    category: 'Salt lamps',
    summary: 'Wooden basket filled with glowing salt crystal chunks.',
    grades: ['Small basket', 'Large basket'],
    packing: lampPacking,
    uses: ['Home decor', 'Spa retail', 'Hospitality'],
    specs: ['Type: wooden basket', 'Fill: salt crystals', 'Packing: export cartons'],
  }),
  item({
    slug: 'usb-salt-lamp-fire-bowl',
    name: 'USB Salt Lamp Fire Bowl Shape',
    category: 'Salt lamps',
    summary: 'Compact USB fire-bowl salt lamp for desks and gift sets.',
    grades: ['USB fire bowl'],
    packing: ['Colour boxes', 'Master cartons', 'Private-label sleeves'],
    uses: ['Gift retail', 'Office decor', 'Hotel shops'],
    specs: ['Power: USB', 'Shape: fire bowl', 'Size: compact'],
  }),
  item({
    slug: 'usb-salt-lamp-flower-bowl',
    name: 'USB Salt Lamp Flower Bowl Shape',
    category: 'Salt lamps',
    summary: 'Compact USB flower-bowl salt lamp for gift retail.',
    grades: ['USB flower bowl'],
    packing: ['Colour boxes', 'Master cartons', 'Private-label sleeves'],
    uses: ['Gift retail', 'Office decor', 'Hotel shops'],
    specs: ['Power: USB', 'Shape: flower bowl', 'Size: compact'],
  }),
  item({
    slug: 'usb-salt-lamp-globe',
    name: 'USB Salt Lamp Globe Shape',
    category: 'Salt lamps',
    summary: 'Compact USB globe salt lamp for desks and amenity programs.',
    grades: ['USB globe'],
    packing: ['Colour boxes', 'Master cartons', 'Private-label sleeves'],
    uses: ['Gift retail', 'Office decor', 'Hotel shops'],
    specs: ['Power: USB', 'Shape: globe', 'Size: compact'],
  }),
  item({
    slug: 'usb-salt-lamp-natural',
    name: 'USB Salt Lamp Natural Shape',
    category: 'Salt lamps',
    summary: 'Compact natural USB salt lamp for gift sets and hotel shops.',
    grades: ['USB natural mini'],
    packing: ['Colour boxes', 'Master cartons', 'Private-label sleeves'],
    uses: ['Gift retail', 'Office decor', 'Hotel shops'],
    specs: ['Power: USB', 'Shape: natural', 'Size: compact'],
  }),
  item({
    slug: 'usb-salt-lamp-pyramid',
    name: 'USB Salt Lamp Pyramid Shape',
    category: 'Salt lamps',
    summary: 'Compact USB pyramid salt lamp for gift and decor cartons.',
    grades: ['USB pyramid'],
    packing: ['Colour boxes', 'Master cartons', 'Private-label sleeves'],
    uses: ['Gift retail', 'Office decor', 'Hotel shops'],
    specs: ['Power: USB', 'Shape: pyramid', 'Size: compact'],
  }),
  item({
    slug: 'tealight-apple',
    name: 'Tea Light Candle Holder Apple Shape',
    category: 'Candle holders',
    summary: 'Apple-shaped salt tealight holder for decor and gift programs.',
    grades: ['Apple shape'],
    packing: holderPacking,
    uses: holderUses,
    specs: ['Type: tealight holder', 'Shape: apple', 'Material: pink salt'],
  }),
  item({
    slug: 'tealight-carved',
    name: 'Tea Light Candle Holder Carved Shape',
    category: 'Candle holders',
    summary: 'Hand-carved salt tealight holder for wholesale decor cartons.',
    grades: ['Carved shape'],
    packing: holderPacking,
    uses: holderUses,
    specs: ['Type: tealight holder', 'Shape: carved', 'Material: pink salt'],
  }),
  item({
    slug: 'tealight-diamond',
    name: 'Tea Light Candle Holder Diamond Shape',
    category: 'Candle holders',
    summary: 'Diamond-shaped salt tealight holder for gift and hospitality lines.',
    grades: ['Diamond shape'],
    packing: holderPacking,
    uses: holderUses,
    specs: ['Type: tealight holder', 'Shape: diamond', 'Material: pink salt'],
  }),
  item({
    slug: 'tealight-heart',
    name: 'Tea Light Candle Holder Heart Shape',
    category: 'Candle holders',
    summary: 'Heart-shaped salt tealight holder for seasonal gift programs.',
    grades: ['Heart shape'],
    packing: holderPacking,
    uses: holderUses,
    specs: ['Type: tealight holder', 'Shape: heart', 'Material: pink salt'],
  }),
  item({
    slug: 'tealight-natural',
    name: 'Tea Light Candle Holder Natural Shape',
    category: 'Candle holders',
    summary: 'Natural salt tealight holder for mixed decor cartons.',
    grades: ['Single hole', 'Two hole', 'Three hole'],
    packing: holderPacking,
    uses: holderUses,
    specs: ['Type: tealight holder', 'Shape: natural', 'Material: pink salt'],
  }),
  item({
    slug: 'tealight-triangle',
    name: 'Tea Light Candle Holder Triangle Shape',
    category: 'Candle holders',
    summary: 'Triangle salt tealight holder for modern decor assortments.',
    grades: ['Triangle shape'],
    packing: holderPacking,
    uses: holderUses,
    specs: ['Type: tealight holder', 'Shape: triangle', 'Material: pink salt'],
  }),
  item({
    slug: 'tealight-twin-heart',
    name: 'Tea Light Candle Holder Twin Heart',
    category: 'Candle holders',
    summary: 'Twin-heart salt tealight holder for gift and seasonal ranges.',
    grades: ['Twin heart'],
    packing: holderPacking,
    uses: holderUses,
    specs: ['Type: tealight holder', 'Shape: twin heart', 'Material: pink salt'],
  }),
  item({
    slug: 'tealight-white-round',
    name: 'Tea Light Candle Holder White Round Shape',
    category: 'Candle holders',
    summary: 'Round white salt tealight holder for lighter decor lines.',
    grades: ['White round'],
    packing: holderPacking,
    uses: holderUses,
    specs: ['Type: tealight holder', 'Shape: round', 'Material: white salt'],
  }),
  item({
    slug: 'tealight-white-star',
    name: 'Tea Light Candle Holder White Star Shape',
    category: 'Candle holders',
    summary: 'White salt star tealight holder for gift and seasonal programs.',
    grades: ['White star'],
    packing: holderPacking,
    uses: holderUses,
    specs: ['Type: tealight holder', 'Shape: star', 'Material: white salt'],
  }),
  item({
    slug: 'tealight-yin-yang',
    name: 'Tea Light Candle Holder Yin Yang Shape',
    category: 'Candle holders',
    summary: 'Yin-yang salt tealight holder for spa and gift wholesale.',
    grades: ['Yin yang'],
    packing: holderPacking,
    uses: holderUses,
    specs: ['Type: tealight holder', 'Shape: yin yang', 'Material: pink salt'],
  }),
  item({
    slug: 'salt-bricks-and-tiles',
    name: 'Salt Bricks and Tiles',
    category: 'Tiles and slabs',
    summary: 'Cut salt bricks and tiles for spa walls, salt rooms, and feature panels.',
    grades: ['Standard tiles', 'Bricks', 'Custom sizes'],
    packing: ['Foam-lined crates', 'Palletized export loads', 'Project-wise labeling'],
    uses: ['Salt rooms', 'Spa interiors', 'Feature walls'],
    specs: ['Form: bricks and tiles', 'Use: wellness interiors', 'Packing: crates'],
  }),
  item({
    slug: 'salt-cooking-tiles',
    name: 'Salt Cooking Tiles',
    category: 'Tiles and slabs',
    summary: 'Food-safe salt cooking tiles for serving, grilling, and table presentation.',
    grades: ['Serving tiles', 'Grill tiles', 'Custom sizes'],
    packing: ['Protective wrap', 'Printed care insert', 'Master export cartons'],
    uses: ['Restaurants', 'Kitchen retail', 'Gift sets'],
    specs: ['Use: food serving', 'Form: cooking tile', 'Packing: protected cartons'],
  }),
  item({
    slug: 'white-salt-tile',
    name: 'White Salt Tile',
    category: 'Tiles and slabs',
    summary: 'White salt tiles for salt rooms, spa walls, and lighter interiors.',
    grades: ['Standard white tile', 'Custom sizes'],
    packing: ['Foam-lined crates', 'Palletized loads', 'Project labels'],
    uses: ['Salt rooms', 'Spa interiors', 'Feature walls'],
    specs: ['Form: white tile', 'Colour: white salt', 'Packing: crates'],
  }),
  item({
    slug: 'steel-tray-cooking-tile',
    name: 'Steel Tray for Cooking Tile',
    category: 'Tiles and slabs',
    summary: 'Steel tray made to hold a salt cooking tile for serving and retail sets.',
    grades: ['Tray for standard tile', 'Custom tray size'],
    packing: ['Protective wrap', 'Master cartons', 'Private-label labels'],
    uses: ['Restaurants', 'Kitchen retail', 'Gift sets'],
    specs: ['Form: steel tray', 'Use: cooking tile holder', 'Packing: cartons'],
  }),
  item({
    slug: 'bath-soap',
    name: 'Salt Bath Soap',
    category: 'Bath and wellness',
    summary: 'Pink salt bath soap for spa retail, hotel amenities, and gift sets.',
    grades: ['Round soap', 'Private-label wrap'],
    packing: ['Individual wrap', 'Gift boxes', 'Export cartons'],
    uses: ['Spa retail', 'Hotel amenities', 'Wellness brands'],
    specs: ['Use: bath', 'Form: soap bar', 'Private label: available'],
  }),
  item({
    slug: 'salt-foot-detox',
    name: 'Salt Foot Detox Massage',
    category: 'Bath and wellness',
    summary: 'Smooth salt massage stones for foot detox menus and spa gift sets.',
    grades: ['Oval stone', 'Flat stone', 'Gift-set pair'],
    packing: ['Pouches', 'Gift boxes', 'Export cartons'],
    uses: ['Spas', 'Wellness retail', 'Gift sets'],
    specs: ['Use: foot massage / spa', 'Material: salt', 'Packing: retail or bulk'],
  }),
  item({
    slug: 'salt-mortar-pestle',
    name: 'Salt Mortar and Pestle',
    category: 'Bath and wellness',
    summary: 'Carved salt mortar and pestle for kitchen retail and gift programs.',
    grades: ['Small set', 'Medium set'],
    packing: ['Gift boxes', 'Protective cartons', 'Private-label sleeves'],
    uses: ['Kitchen retail', 'Gift wholesale', 'Hospitality'],
    specs: ['Form: mortar and pestle', 'Material: salt', 'Packing: gift or bulk'],
  }),
  item({
    slug: 'salt-massage-roller',
    name: 'Salt Roller for Massage',
    category: 'Bath and wellness',
    summary: 'Salt massage roller for spa menus, wellness retail, and gift sets.',
    grades: ['Single roller', 'Gift box'],
    packing: ['Pouches', 'Gift boxes', 'Export cartons'],
    uses: ['Spas', 'Wellness retail', 'Gift sets'],
    specs: ['Use: massage', 'Material: salt roller', 'Packing: retail or bulk'],
  }),
  item({
    slug: 'salt-shot-glass',
    name: 'Salt Shot Glass',
    category: 'Bath and wellness',
    summary: 'Carved salt shot glasses for hospitality, gift retail, and table service.',
    grades: ['Single glass', 'Set of 2', 'Set of 4'],
    packing: ['Gift boxes', 'Protective cartons', 'Private-label sleeves'],
    uses: ['Hospitality', 'Gift retail', 'Table service'],
    specs: ['Form: carved glass', 'Use: serving', 'Packing: gift or bulk'],
  }),
  item({
    slug: 'white-bath-soap',
    name: 'White Salt Bath Soap',
    category: 'Bath and wellness',
    summary: 'White salt bath soap for spa amenities and wellness retail.',
    grades: ['Round white soap', 'Private-label wrap'],
    packing: ['Individual wrap', 'Gift boxes', 'Export cartons'],
    uses: ['Spa retail', 'Hotel amenities', 'Wellness brands'],
    specs: ['Use: bath', 'Colour: white salt', 'Private label: available'],
  }),
  item({
    slug: 'animal-salt-lick',
    name: 'Animal Salt Lick',
    category: 'Animal lick',
    summary: 'Natural salt licks for livestock programs, farms, and agricultural distributors.',
    grades: ['Natural lick', 'Pressed lick', 'Rope or hole options'],
    packing: ['Individual wrap', 'Export cartons', 'Pallet loads'],
    uses: ['Livestock farms', 'Agri distributors', 'Feed programs'],
    specs: ['Use: animal lick', 'Form: block or natural', 'Supply: bulk / container'],
  }),
]

export const quotationGroups = [
  {
    id: 'edible',
    title: 'Edible pink salt',
    text: 'Pink and black salt in fine and granule grades, plus rock salt lumps. Bulk bags or retail packs.',
    category: 'Edible salt',
  },
  {
    id: 'lamps',
    title: 'Salt lamps',
    text: 'Natural, fancy, USB, basket, and animal figurine lamps for wholesale and gift programs.',
    category: 'Salt lamps',
  },
  {
    id: 'candle',
    title: 'Tea light candle holders',
    text: 'Natural and carved salt candle holders in the shapes buyers ask for.',
    category: 'Candle holders',
  },
  {
    id: 'tiles',
    title: 'Salt tiles, bricks and cooking slabs',
    text: 'Tiles and bricks for salt rooms and walls, plus cooking tiles and steel trays.',
    category: 'Tiles and slabs',
  },
  {
    id: 'wellness',
    title: 'Bath and wellness',
    text: 'Bath soap, foot massage stones, rollers, mortar sets, and salt shot glasses.',
    category: 'Bath and wellness',
  },
  {
    id: 'lick',
    title: 'Animal lick salt',
    text: 'Natural mineral lick salt for livestock, packed for bulk shipment.',
    category: 'Animal lick',
  },
] as const

export const productCategories = [
  {
    title: 'Edible Pink Salt',
    text: 'Pink and black salt in fine and granule grades, plus rock salt lumps. Bulk bags, pouches, jars, and grinders.',
    href: '/products?category=Edible%20salt',
    image: '/images/categories/edible-salt.jpg',
    badge: 'MOQ from 25 tons (bulk)',
  },
  {
    title: 'Salt Lamps',
    text: 'Natural, fancy-shape, USB, basket, and figurine lamps for wholesale, spa retail, and gift programs.',
    href: '/products?category=Salt%20lamps',
    image: '/images/categories/salt-lamp.jpg',
    badge: 'MOQ from 100 pcs per design',
  },
  {
    title: 'Tea Light Candle Holders',
    text: 'Natural and carved salt holders for home decor, hospitality, and seasonal gift lines.',
    href: '/products?category=Candle%20holders',
    image: '/images/categories/candle-holder.jpg',
    badge: 'Mixed designs per container',
  },
  {
    title: 'Salt Tiles, Bricks and Cooking Slabs',
    text: 'Tiles and bricks for salt rooms and walls, plus food-grade cooking tiles and serving trays.',
    href: '/products?category=Tiles%20and%20slabs',
    image: '/images/categories/salt-tiles.jpg',
    badge: 'MOQ from 1,000 pcs',
  },
  {
    title: 'Animal Lick Salt',
    text: 'Natural mineral lick salt for livestock, on rope or in blocks, packed for bulk shipment.',
    href: '/products?category=Animal%20lick',
    image: '/images/categories/animal-lick.jpg',
    badge: 'Bulk / container loads',
  },
  {
    title: 'Bath and Wellness',
    text: 'Bath soap, massage stones, rollers, mortar sets, and shot glasses, with private-label packing available.',
    href: '/products?category=Bath%20and%20wellness',
    image: '/images/categories/bath-wellness.jpg',
    badge: 'Private label available',
  },
]

export const productLines = {
  'pink-fine': {
    label: 'Pink salt – fine',
    category: 'Edible salt',
    slugs: ['pink-table-salt-fine'],
  },
  'pink-granule': {
    label: 'Pink salt – granule',
    category: 'Edible salt',
    slugs: ['pink-table-salt-granule'],
  },
  black: {
    label: 'Black salt',
    category: 'Edible salt',
    slugs: ['black-salt-fine', 'black-salt-granule'],
  },
  rock: {
    label: 'Rock salt lumps',
    category: 'Edible salt',
    slugs: ['pink-rock-salt-lumps'],
  },
  natural: {
    label: 'Natural shape',
    category: 'Salt lamps',
    slugs: ['salt-lamp-aroma-natural', 'salt-lamp-natural', 'salt-lamp-white-natural'],
  },
  fancy: {
    label: 'Fancy shapes',
    category: 'Salt lamps',
    slugs: [
      'salt-lamp-angel',
      'salt-lamp-brick',
      'salt-lamp-cylinder-ring',
      'salt-lamp-diamond',
      'salt-lamp-egg',
      'salt-lamp-fire-bowl',
      'salt-lamp-football',
      'salt-lamp-globe',
      'salt-lamp-leaf-fire-bowl',
      'salt-lamp-mushroom',
      'salt-lamp-pearl',
      'salt-lamp-pyramid',
      'salt-lamp-rings-fire-bowl',
      'salt-lamp-table',
      'salt-lamp-tear-drop',
      'salt-lamp-vase',
      'salt-lamp-white-cylinder',
      'salt-lamp-white-globe',
      'salt-lamp-white-pyramid',
    ],
  },
  usb: {
    label: 'USB lamps',
    category: 'Salt lamps',
    slugs: [
      'usb-salt-lamp-fire-bowl',
      'usb-salt-lamp-flower-bowl',
      'usb-salt-lamp-globe',
      'usb-salt-lamp-natural',
      'usb-salt-lamp-pyramid',
    ],
  },
  basket: {
    label: 'Basket lamps',
    category: 'Salt lamps',
    slugs: ['salt-lamp-steel-basket', 'salt-lamp-wooden-basket'],
  },
  figurine: {
    label: 'Animal figurines',
    category: 'Salt lamps',
    slugs: ['salt-lamp-cat', 'salt-lamp-dolphin', 'salt-lamp-eagle', 'salt-lamp-elephant', 'salt-lamp-rabbit'],
  },
} as const

export type ProductLineId = keyof typeof productLines

export const productNavColumns = [
  {
    title: 'Edible salt',
    href: '/products?category=Edible%20salt',
    allLabel: 'All edible salt',
    items: [
      { label: 'Pink salt – fine', href: '/products?line=pink-fine' },
      { label: 'Pink salt – granule', href: '/products?line=pink-granule' },
      { label: 'Black salt', href: '/products?line=black' },
      { label: 'Rock salt lumps', href: '/products?line=rock' },
    ],
  },
  {
    title: 'Salt lamps',
    href: '/products?category=Salt%20lamps',
    items: [
      { label: 'Natural shape', href: '/products?line=natural' },
      { label: 'Fancy shapes', href: '/products?line=fancy' },
      { label: 'USB lamps', href: '/products?line=usb' },
      { label: 'Basket lamps', href: '/products?line=basket' },
      { label: 'Animal figurines', href: '/products?line=figurine' },
    ],
  },
] as const

export const productNavLinks = [
  { title: 'Candle holders', href: '/products?category=Candle%20holders' },
  { title: 'Tiles, bricks & cooking slabs', href: '/products?category=Tiles%20and%20slabs' },
  { title: 'Bath & wellness', href: '/products?category=Bath%20and%20wellness' },
  { title: 'Animal lick salt', href: '/products?category=Animal%20lick' },
] as const

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug)
}

export function getProductLine(line: string) {
  if (line in productLines) return productLines[line as ProductLineId]
  return null
}

export function productMatchesLine(slug: string, line: string) {
  const activeLine = getProductLine(line)
  return !activeLine || (activeLine.slugs as readonly string[]).includes(slug)
}

const categorySearchAliases: Record<string, string[]> = {
  'Edible salt': ['Edible salt', 'All edible salt'],
  'Salt lamps': ['Salt lamps', 'Salt lamp'],
  'Candle holders': ['Candle holders', 'Tea light candle holders', 'Tea light candle holder'],
  'Tiles and slabs': ['Tiles and slabs', 'Tiles, bricks & cooking slabs', 'Salt tiles, bricks and cooking slabs'],
  'Bath and wellness': ['Bath and wellness', 'Bath & wellness'],
  'Animal lick': ['Animal lick', 'Animal lick salt', 'Animal salt lick'],
}

function normalizeSearch(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[–—-]/g, ' ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

function productSearchText(product: Product) {
  const line = Object.values(productLines).find((entry) =>
    (entry.slugs as readonly string[]).includes(product.slug),
  )
  return normalizeSearch(
    [
      product.name,
      product.category,
      product.summary,
      product.description,
      ...product.grades,
      ...product.packing,
      ...product.uses,
      ...product.specs,
      line?.label ?? '',
      ...(categorySearchAliases[product.category] ?? []),
    ].join(' '),
  )
}

export function productMatchesQuery(product: Product, query: string) {
  const value = normalizeSearch(query)
  if (!value) return true
  const haystack = productSearchText(product)
  if (haystack.includes(value)) return true
  return value.split(' ').every((token) => {
    if (haystack.includes(token)) return true
    if (token.endsWith('s') && haystack.includes(token.slice(0, -1))) return true
    return false
  })
}
