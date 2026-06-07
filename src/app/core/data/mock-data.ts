import {
  BrandSettings, AppSetting, HeroItem, TodaysSpecial,
  FeaturedItem, Category, MenuItem, GalleryItem,
  ExperienceItem, Review
} from '../models/index';

// ============================================
// BRAND SETTINGS
// ============================================
export const MOCK_BRAND_SETTINGS: BrandSettings = {
  restaurant_name: 'Sri Devi Family Restaurant',
  tagline: 'Where Tradition Meets Taste',
  logo_url: '',
  phone: '944067788',
  whatsapp: '91944067788',
  email: 'info@sridevirestaurant.com',
  address: 'Beside Royal Oak Furniture, Lalacheruvu, Rajahmundry, Andhra Pradesh - 533105',
  instagram: '',
  facebook: '',
  youtube: '',
  google_maps_url: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15271.846844059537!2d81.7787!3d17.0005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a37a1a1a1a1a1a1%3A0x0!2sLalacheruvu%2C%20Rajahmundry!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
  opening_hours: 'Mon - Sun: 11:00 AM - 11:00 PM',
};

// ============================================
// APP SETTINGS
// ============================================
export const MOCK_SETTINGS: AppSetting[] = [
  { key: 'show_prices', value: 'true' },
  { key: 'show_serving', value: 'true' },
  { key: 'show_quantity', value: 'true' },
  { key: 'show_reviews', value: 'true' },
];

// ============================================
// HERO ITEMS
// ============================================
export const MOCK_HERO_ITEMS: HeroItem[] = [
  {
    id: 'hero-1',
    title: 'A Legacy of Authentic Flavors',
    subtitle: 'Slow-cooked biryanis and rich curries, crafted from recipes passed through generations.',
    media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=1400&q=80' },
    display_order: 1,
    active: true,
  },
  {
    id: 'hero-2',
    title: 'Crafted by Tradition, Served with Love',
    subtitle: 'Every spice measured, every flame tended, every plate a work of devotion.',
    media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=1400&q=80' },
    display_order: 2,
    active: true,
  },
  {
    id: 'hero-3',
    title: 'Family Gatherings, Perfected',
    subtitle: 'A welcoming space where meals become memories and every table tells a story.',
    media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&q=80' },
    display_order: 3,
    active: true,
  },
  {
    id: 'hero-4',
    title: 'Every Dish Tells a Story',
    subtitle: 'From the sizzle of the tandoor to the aroma of fresh spices, experience the art of Indian cooking.',
    media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=1400&q=80' },
    display_order: 4,
    active: true,
  },
];

// ============================================
// TODAY'S SPECIALS
// ============================================
export const MOCK_TODAYS_SPECIALS: TodaysSpecial[] = [
  {
    id: 'ts-1',
    dish_name: 'Chicken Dum Biryani',
    short_description: 'Slow-cooked aromatic rice layered with tender chicken',
    media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=200&q=80' },
    active: true,
  },
  {
    id: 'ts-2',
    dish_name: 'Mutton Fry Piece Biryani',
    short_description: 'Rich mutton pieces in fragrant basmati layers',
    media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1642821373181-696a54913e93?w=200&q=80' },
    active: true,
  },
  {
    id: 'ts-3',
    dish_name: 'Family Special Combo',
    short_description: 'A feast for four with biryani, starters, and dessert',
    media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=200&q=80' },
    active: true,
  },
  {
    id: 'ts-4',
    dish_name: 'Paneer Chef Special',
    short_description: 'Cottage cheese in signature creamy gravy',
    media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200&q=80' },
    active: true,
  },
];

// ============================================
// FEATURED ITEMS
// ============================================
export const MOCK_FEATURED_ITEMS: FeaturedItem[] = [
  {
    id: 'feat-1',
    name: 'Hyderabadi Chicken Dum Biryani',
    description: 'Fragrant basmati rice layered with marinated chicken, slow-cooked in a sealed pot over low flame. Each grain carries the essence of saffron, cardamom, and decades of perfected technique.',
    media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&q=80' },
    chef_note: 'We seal each pot with fresh dough to trap every drop of flavor. The biryani rests for exactly 45 minutes after cooking — patience is the secret ingredient.',
    badge: 'Signature',
    active: true,
  },
  {
    id: 'feat-2',
    name: 'Mutton Rogan Josh',
    description: 'Tender mutton slow-braised in a rich Kashmiri gravy of dried red chilies, fennel, and ginger. The deep crimson hue comes from authentic Kashmiri chili — vibrant color, gentle warmth.',
    media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1545247181-516773cae754?w=800&q=80' },
    chef_note: 'Our spice blend for Rogan Josh is ground fresh each morning. We source our Kashmiri chilies directly from the valley.',
    badge: 'Chef Special',
    active: true,
  },
  {
    id: 'feat-3',
    name: 'Paneer Butter Masala',
    description: 'Cubes of house-made paneer swimming in a velvety tomato-cashew gravy, finished with a generous swirl of butter and a touch of cream. Comfort food elevated to an art form.',
    media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=800&q=80' },
    chef_note: 'We prepare our paneer fresh in-house every day. The tomato base simmers for three hours to achieve that signature silky texture.',
    badge: 'Vegetarian Star',
    active: true,
  },
  {
    id: 'feat-4',
    name: 'Tandoori Chicken',
    description: 'Free-range chicken marinated overnight in yogurt, Kashmiri chili, and a proprietary blend of 18 spices. Roasted in our clay tandoor at 480 degrees until charred outside and juicy within.',
    media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800&q=80' },
    chef_note: 'The tandoor is the heart of our kitchen. We maintain it at a precise temperature and never rush the process — each piece spends exactly 12 minutes over the coals.',
    badge: 'Classic',
    active: true,
  },
  {
    id: 'feat-5',
    name: 'Gongura Mutton',
    description: 'An authentic Andhra delicacy featuring tender mutton cooked with sorrel leaves, green chilies, and garlic. The tangy sourness of gongura creates a uniquely bold and memorable flavor.',
    media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1574653853027-5382a3d23a15?w=800&q=80' },
    chef_note: 'Gongura is the soul of Andhra cuisine. We source our sorrel leaves from local farms in East Godavari, ensuring peak freshness and that perfect tangy bite.',
    badge: 'Andhra Special',
    active: true,
  },
  {
    id: 'feat-6',
    name: 'Prawns Masala',
    description: 'Plump river prawns tossed in a fiery coastal masala of freshly ground black pepper, curry leaves, and coconut. A tribute to the culinary heritage of the Godavari delta.',
    media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1625943553852-781c6dd46faa?w=800&q=80' },
    chef_note: 'Our prawns arrive fresh from the Godavari river each morning. We never use frozen seafood — freshness is non-negotiable.',
    badge: 'Coastal Gem',
    active: true,
  },
];

// ============================================
// CATEGORIES
// ============================================
export const MOCK_CATEGORIES: Category[] = [
  {
    id: 'cat-1',
    name: 'Biryani',
    icon_url: '',
    cover: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80' },
    active: true,
  },
  {
    id: 'cat-2',
    name: 'Starters',
    icon_url: '',
    cover: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600&q=80' },
    active: true,
  },
  {
    id: 'cat-3',
    name: 'Main Course',
    icon_url: '',
    cover: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80' },
    active: true,
  },
  {
    id: 'cat-4',
    name: 'Tandoor',
    icon_url: '',
    cover: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600&q=80' },
    active: true,
  },
  {
    id: 'cat-5',
    name: 'Desserts',
    icon_url: '',
    cover: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&q=80' },
    active: true,
  },
  {
    id: 'cat-6',
    name: 'Beverages',
    icon_url: '',
    cover: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&q=80' },
    active: true,
  },
];

// ============================================
// MENU ITEMS
// ============================================
export const MOCK_MENU_ITEMS: MenuItem[] = [
  // Biryani
  {
    id: 'mi-1', category_id: 'cat-1', name: 'Chicken Dum Biryani',
    description: 'Aromatic basmati rice layered with marinated chicken, cooked on slow flame with saffron and whole spices.',
    price: 320, quantity: '1 Plate', serving: 'Serves 1', ingredients: 'Basmati Rice, Chicken, Yogurt, Saffron, Cardamom, Cinnamon, Bay Leaf, Mint, Onions',
    spice_level: 'medium', veg_type: 'non-veg',
    media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80' },
    active: true,
  },
  {
    id: 'mi-2', category_id: 'cat-1', name: 'Mutton Dum Biryani',
    description: 'Rich and flavorful biryani with tender mutton pieces slow-cooked in a sealed pot with aged basmati.',
    price: 380, quantity: '1 Plate', serving: 'Serves 1', ingredients: 'Basmati Rice, Mutton, Yogurt, Saffron, Garam Masala, Mint, Fried Onions',
    spice_level: 'medium', veg_type: 'non-veg',
    media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1642821373181-696a54913e93?w=600&q=80' },
    active: true,
  },
  {
    id: 'mi-3', category_id: 'cat-1', name: 'Veg Biryani',
    description: 'Fragrant rice cooked with seasonal vegetables, paneer, and aromatic whole spices in the dum style.',
    price: 250, quantity: '1 Plate', serving: 'Serves 1', ingredients: 'Basmati Rice, Mixed Vegetables, Paneer, Saffron, Mint, Cashews',
    spice_level: 'mild', veg_type: 'veg',
    media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600&q=80' },
    active: true,
  },
  {
    id: 'mi-4', category_id: 'cat-1', name: 'Prawns Biryani',
    description: 'Coastal-style biryani with fresh river prawns, coconut milk, and a hint of curry leaves.',
    price: 420, quantity: '1 Plate', serving: 'Serves 1', ingredients: 'Basmati Rice, Prawns, Coconut Milk, Curry Leaves, Green Chili, Ginger',
    spice_level: 'hot', veg_type: 'non-veg',
    media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1625943553852-781c6dd46faa?w=600&q=80' },
    active: true,
  },
  // Starters
  {
    id: 'mi-5', category_id: 'cat-2', name: 'Tandoori Chicken',
    description: 'Whole chicken marinated in yogurt and Kashmiri spices, roasted to perfection in our clay tandoor.',
    price: 350, quantity: 'Full', serving: 'Serves 2', ingredients: 'Chicken, Yogurt, Kashmiri Chili, Ginger-Garlic Paste, Lemon, Garam Masala',
    spice_level: 'medium', veg_type: 'non-veg',
    media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600&q=80' },
    active: true,
  },
  {
    id: 'mi-6', category_id: 'cat-2', name: 'Chicken 65',
    description: 'Crispy deep-fried chicken bites tossed with curry leaves, dried red chilies, and a hint of yogurt.',
    price: 280, quantity: '1 Plate', serving: 'Serves 2', ingredients: 'Chicken, Corn Flour, Yogurt, Curry Leaves, Red Chili, Ginger',
    spice_level: 'hot', veg_type: 'non-veg',
    media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1610057099443-fde6c99db9e1?w=600&q=80' },
    active: true,
  },
  {
    id: 'mi-7', category_id: 'cat-2', name: 'Paneer Tikka',
    description: 'Cubes of fresh paneer marinated with hung curd and spices, grilled in the tandoor until lightly charred.',
    price: 260, quantity: '1 Plate', serving: 'Serves 2', ingredients: 'Paneer, Bell Peppers, Onion, Hung Curd, Tandoori Masala, Lemon',
    spice_level: 'mild', veg_type: 'veg',
    media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600&q=80' },
    active: true,
  },
  {
    id: 'mi-8', category_id: 'cat-2', name: 'Apollo Fish',
    description: 'Hyderabadi-style crispy fish strips tossed with onions, curry leaves, and fiery red chili sauce.',
    price: 340, quantity: '1 Plate', serving: 'Serves 2', ingredients: 'Fish Fillets, Corn Flour, Onions, Curry Leaves, Red Chili Paste, Soy Sauce',
    spice_level: 'extra-hot', veg_type: 'non-veg',
    media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?w=600&q=80' },
    active: true,
  },
  // Main Course
  {
    id: 'mi-9', category_id: 'cat-3', name: 'Butter Chicken',
    description: 'Tandoor-smoked chicken in a luscious tomato-butter gravy, finished with cream and kasoori methi.',
    price: 320, quantity: '1 Plate', serving: 'Serves 2', ingredients: 'Chicken, Tomatoes, Butter, Cream, Cashews, Kasoori Methi, Garam Masala',
    spice_level: 'mild', veg_type: 'non-veg',
    media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600&q=80' },
    active: true,
  },
  {
    id: 'mi-10', category_id: 'cat-3', name: 'Paneer Butter Masala',
    description: 'House-made paneer cubes in a silky tomato-cashew gravy with butter and a dash of cream.',
    price: 280, quantity: '1 Plate', serving: 'Serves 2', ingredients: 'Paneer, Tomatoes, Cashews, Butter, Cream, Cardamom, Kasoori Methi',
    spice_level: 'mild', veg_type: 'veg',
    media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600&q=80' },
    active: true,
  },
  {
    id: 'mi-11', category_id: 'cat-3', name: 'Mutton Rogan Josh',
    description: 'Kashmiri-style slow-braised mutton in a rich red chili and fennel gravy.',
    price: 380, quantity: '1 Plate', serving: 'Serves 2', ingredients: 'Mutton, Kashmiri Chili, Fennel, Ginger, Yogurt, Bay Leaf',
    spice_level: 'hot', veg_type: 'non-veg',
    media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1545247181-516773cae754?w=600&q=80' },
    active: true,
  },
  {
    id: 'mi-12', category_id: 'cat-3', name: 'Gongura Chicken',
    description: 'Andhra-style chicken cooked with tangy sorrel leaves, green chilies, and garlic.',
    price: 300, quantity: '1 Plate', serving: 'Serves 2', ingredients: 'Chicken, Gongura Leaves, Green Chili, Garlic, Mustard Seeds, Cumin',
    spice_level: 'hot', veg_type: 'non-veg',
    media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1574653853027-5382a3d23a15?w=600&q=80' },
    active: true,
  },
  {
    id: 'mi-13', category_id: 'cat-3', name: 'Dal Tadka',
    description: 'Yellow lentils tempered with cumin, garlic, and dried red chilies, served with steamed rice.',
    price: 180, quantity: '1 Bowl', serving: 'Serves 2', ingredients: 'Toor Dal, Cumin, Garlic, Ghee, Red Chili, Coriander',
    spice_level: 'mild', veg_type: 'veg',
    media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=80' },
    active: true,
  },
  // Tandoor
  {
    id: 'mi-14', category_id: 'cat-4', name: 'Chicken Seekh Kebab',
    description: 'Minced chicken blended with fresh herbs and spices, skewered and grilled in the tandoor.',
    price: 300, quantity: '4 Pieces', serving: 'Serves 2', ingredients: 'Minced Chicken, Onions, Green Chili, Coriander, Mint, Garam Masala',
    spice_level: 'medium', veg_type: 'non-veg',
    media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600&q=80' },
    active: true,
  },
  {
    id: 'mi-15', category_id: 'cat-4', name: 'Tandoori Prawns',
    description: 'Fresh river prawns marinated in a spiced yogurt paste and grilled in the tandoor until smoky.',
    price: 420, quantity: '6 Pieces', serving: 'Serves 2', ingredients: 'Prawns, Hung Curd, Tandoori Masala, Lemon, Ajwain, Chili Powder',
    spice_level: 'medium', veg_type: 'non-veg',
    media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1625943553852-781c6dd46faa?w=600&q=80' },
    active: true,
  },
  {
    id: 'mi-16', category_id: 'cat-4', name: 'Garlic Naan',
    description: 'Soft leavened bread brushed with garlic butter, baked in our clay tandoor until golden.',
    price: 80, quantity: '1 Piece', serving: 'Serves 1', ingredients: 'Refined Flour, Garlic, Butter, Yogurt, Baking Powder',
    spice_level: 'mild', veg_type: 'veg',
    media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80' },
    active: true,
  },
  // Desserts
  {
    id: 'mi-17', category_id: 'cat-5', name: 'Gulab Jamun',
    description: 'Soft milk-solid dumplings deep-fried to golden brown and soaked in warm rose-cardamom sugar syrup.',
    price: 120, quantity: '4 Pieces', serving: 'Serves 2', ingredients: 'Khoya, Milk Powder, Rose Water, Cardamom, Sugar, Saffron',
    spice_level: 'mild', veg_type: 'veg',
    media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1666190020241-50c5fae07e8e?w=600&q=80' },
    active: true,
  },
  {
    id: 'mi-18', category_id: 'cat-5', name: 'Double Ka Meetha',
    description: 'A Hyderabadi classic — bread slices fried in ghee and soaked in saffron-flavored sweetened milk.',
    price: 150, quantity: '1 Plate', serving: 'Serves 2', ingredients: 'Bread, Ghee, Milk, Saffron, Cardamom, Almonds, Pistachios',
    spice_level: 'mild', veg_type: 'veg',
    media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&q=80' },
    active: true,
  },
  // Beverages
  {
    id: 'mi-19', category_id: 'cat-6', name: 'Masala Chai',
    description: 'Strong Assam tea brewed with fresh ginger, cardamom, cloves, and whole milk.',
    price: 50, quantity: '1 Cup', serving: 'Serves 1', ingredients: 'Assam Tea, Milk, Ginger, Cardamom, Cloves, Sugar',
    spice_level: 'mild', veg_type: 'veg',
    media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=600&q=80' },
    active: true,
  },
  {
    id: 'mi-20', category_id: 'cat-6', name: 'Mango Lassi',
    description: 'Chilled yogurt blended with Alphonso mango pulp and a touch of cardamom.',
    price: 100, quantity: '1 Glass', serving: 'Serves 1', ingredients: 'Yogurt, Alphonso Mango Pulp, Sugar, Cardamom, Ice',
    spice_level: 'mild', veg_type: 'veg',
    media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=600&q=80' },
    active: true,
  },
  {
    id: 'mi-21', category_id: 'cat-6', name: 'Fresh Lime Soda',
    description: 'Freshly squeezed lime with soda, a pinch of black salt, and cumin — refreshing and tangy.',
    price: 70, quantity: '1 Glass', serving: 'Serves 1', ingredients: 'Fresh Lime, Soda, Black Salt, Cumin, Sugar, Mint',
    spice_level: 'mild', veg_type: 'veg',
    media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&q=80' },
    active: true,
  },
];

// ============================================
// GALLERY
// ============================================
export const MOCK_GALLERY: GalleryItem[] = [
  { id: 'gal-1', media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80' }, category: 'Interior', active: true },
  { id: 'gal-2', media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&q=80' }, category: 'Food', active: true },
  { id: 'gal-3', media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80' }, category: 'Interior', active: true },
  { id: 'gal-4', media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800&q=80' }, category: 'Food', active: true },
  { id: 'gal-5', media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80' }, category: 'Kitchen', active: true },
  { id: 'gal-6', media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=800&q=80' }, category: 'Food', active: true },
  { id: 'gal-7', media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80' }, category: 'Interior', active: true },
  { id: 'gal-8', media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&q=80' }, category: 'Food', active: true },
  { id: 'gal-9', media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1574653853027-5382a3d23a15?w=800&q=80' }, category: 'Food', active: true },
  { id: 'gal-10', media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1530554764233-e79e16c91d08?w=800&q=80' }, category: 'Events', active: true },
  { id: 'gal-11', media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=800&q=80' }, category: 'Kitchen', active: true },
  { id: 'gal-12', media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1625943553852-781c6dd46faa?w=600&q=80' }, category: 'Food', active: true },
  { id: 'gal-13', media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=800&q=80' }, category: 'Events', active: true },
  { id: 'gal-14', media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&q=80' }, category: 'Food', active: true },
];

// ============================================
// EXPERIENCE ITEMS
// ============================================
export const MOCK_EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'exp-1',
    title: 'Our Dining Space',
    description: 'Step into a warm, thoughtfully designed space where families gather and conversations flow freely. Our dining area blends traditional aesthetics with modern comfort, creating the perfect setting for every occasion.',
    media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80' },
    category: 'dining',
    display_order: 1,
    active: true,
  },
  {
    id: 'exp-2',
    title: 'Private Dining',
    description: 'Celebrate birthdays, anniversaries, and milestones in our dedicated private dining section. Designed for intimate gatherings, it offers the same exceptional food and service in a more personal setting.',
    media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80' },
    category: 'dining',
    display_order: 2,
    active: true,
  },
  {
    id: 'exp-3',
    title: 'The Kitchen',
    description: 'Our kitchen is where tradition comes alive. Fresh ingredients are transformed into extraordinary dishes by hands that have mastered the art over years of dedication and passion.',
    media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80' },
    category: 'kitchen',
    display_order: 3,
    active: true,
  },
  {
    id: 'exp-4',
    title: 'Meet Our Chef',
    description: 'Behind every unforgettable meal is a chef who treats cooking as a calling. Our head chef brings decades of experience and an unwavering commitment to authenticity in every dish.',
    media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800&q=80' },
    category: 'chef',
    display_order: 4,
    active: true,
  },
  {
    id: 'exp-5',
    title: 'Warm Hospitality',
    description: 'At Sri Devi, hospitality is not a service — it is a tradition. From the moment you walk in to the last bite on your plate, our team ensures every guest feels like family.',
    media: { media_type: 'image', media_url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80' },
    category: 'hospitality',
    display_order: 5,
    active: true,
  },
];

// ============================================
// REVIEWS
// ============================================
export const MOCK_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    customer_name: 'Rajesh Sharma',
    review: 'The Chicken Dum Biryani here is hands down the best in Rajahmundry. The flavors are authentic, and the meat is incredibly tender. We bring our entire family here every weekend.',
    rating: 5,
    active: true,
  },
  {
    id: 'rev-2',
    customer_name: 'Priya Reddy',
    review: 'Finally, a restaurant that understands real Andhra flavors. The Gongura Mutton transported me straight to my grandmother\'s kitchen. Absolutely phenomenal.',
    rating: 5,
    active: true,
  },
  {
    id: 'rev-3',
    customer_name: 'Venkat Rao',
    review: 'Outstanding food and impeccable service. The ambience is perfect for family dinners. We celebrated our anniversary here and the experience was beyond our expectations.',
    rating: 5,
    active: true,
  },
  {
    id: 'rev-4',
    customer_name: 'Lakshmi Devi',
    review: 'The Paneer Butter Masala is incredibly rich and flavorful. As a vegetarian, I often struggle to find quality options, but Sri Devi has an excellent vegetarian spread.',
    rating: 4,
    active: true,
  },
  {
    id: 'rev-5',
    customer_name: 'Arun Kumar',
    review: 'The tandoori items are exceptional. You can taste the quality of the marination and the authentic clay oven cooking. The Seekh Kebabs are a must-try.',
    rating: 5,
    active: true,
  },
  {
    id: 'rev-6',
    customer_name: 'Meenakshi Iyer',
    review: 'We hosted a family gathering here for 25 people. The staff was incredibly accommodating, the food was served hot and fresh, and every single person loved the meal.',
    rating: 5,
    active: true,
  },
  {
    id: 'rev-7',
    customer_name: 'Srinivas Murthy',
    review: 'The Prawns Biryani is a revelation. Fresh river prawns with perfectly spiced rice — you can taste the coastal heritage in every bite. Highly recommended.',
    rating: 4,
    active: true,
  },
  {
    id: 'rev-8',
    customer_name: 'Deepa Nair',
    review: 'Clean, well-maintained restaurant with warm hospitality. The Double Ka Meetha dessert is the perfect way to end a wonderful meal. We keep coming back.',
    rating: 5,
    active: true,
  },
];
