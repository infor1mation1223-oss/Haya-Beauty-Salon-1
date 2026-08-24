export const siteConfig = {
  name: 'Haya Beauty Salon',
  phone: '03442782872',
  phoneDisplay: '0344 278 2872',
  whatsapp: '923442782872',
  email: '',
  address: {
    line1: 'House # 426, Sector 9/E1',
    line2: 'New Saeedabad, Baldia Town',
    line3: 'Karachi, 75760, Pakistan',
    full: 'House # 426, Sector 9/E1, New Saeedabad, Baldia Town Karachi, Sector 9, Baldia, Karachi, 75760, Pakistan',
    short: 'Baldia Town, Karachi',
  },
  rating: 4.7,
  reviewCount: 6,
  youtube: 'https://www.youtube.com/channel/UCQMSPQxwXByFUPrP3z6-WKA',
  mapsQuery: 'Haya Beauty Salon, House 426, Sector 9/E1, New Saeedabad, Baldia Town, Karachi, 75760, Pakistan',
  tagline: 'Where Beauty Meets Confidence',
  description:
    'Haya Beauty Salon provides a welcoming beauty experience in Karachi. Discover personalized beauty services in an elegant, relaxing environment designed to make you feel your best.',
  openingHours: 'Please contact the salon for current timings',
} as const;

export const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Reviews', path: '/reviews' },
  { label: 'Contact', path: '/contact' },
] as const;

export const services = [
  {
    id: 'hair-styling',
    title: 'Hair Styling',
    category: 'Hair',
    description:
      'Expert cuts, blowouts, and styling tailored to your face shape and personal aesthetic.',
    image: 'https://images.pexels.com/photos/696285/pexels-photo-696285.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Woman receiving professional hair styling service in a salon',
    duration: '',
    price: 'Price available on inquiry',
  },
  {
    id: 'hair-care',
    title: 'Hair Care',
    category: 'Hair',
    description:
      'Nourishing treatments, deep conditioning, and scalp care to restore shine and health.',
    image: 'https://images.pexels.com/photos/23349912/pexels-photo-23349912.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Hairdresser carefully combing and styling wet hair',
    duration: '',
    price: 'Price available on inquiry',
  },
  {
    id: 'makeup',
    title: 'Makeup',
    category: 'Makeup',
    description:
      'Flawless makeup application for everyday elegance, special occasions, and events.',
    image: 'https://images.pexels.com/photos/36143086/pexels-photo-36143086.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Close-up of a woman with elegant makeup and bold eyes',
    duration: '',
    price: 'Price available on inquiry',
  },
  {
    id: 'facial-skin-care',
    title: 'Facial & Skin Care',
    category: 'Skin Care',
    description:
      'Rejuvenating facials and skincare treatments for a radiant, healthy complexion.',
    image: 'https://images.pexels.com/photos/37229301/pexels-photo-37229301.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Woman receiving a relaxing facial mask treatment at a spa',
    duration: '',
    price: 'Price available on inquiry',
  },
  {
    id: 'bridal-beauty',
    title: 'Bridal Beauty',
    category: 'Bridal',
    description:
      'Complete bridal looks designed to make your special day unforgettable and truly yours.',
    image: 'https://images.pexels.com/photos/20882448/pexels-photo-20882448.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Bride having makeup applied in preparation for her wedding day',
    duration: '',
    price: 'Price available on inquiry',
  },
  {
    id: 'manicure-pedicure',
    title: 'Manicure & Pedicure',
    category: 'Nails',
    description:
      'Pampering nail care for hands and feet, from classic polish to artistic nail design.',
    image: 'https://images.pexels.com/photos/17056222/pexels-photo-17056222.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Beautician applying nail polish during a professional pedicure session',
    duration: '',
    price: 'Price available on inquiry',
  },
] as const;

export const serviceCategories = ['All', 'Hair', 'Makeup', 'Skin Care', 'Nails', 'Bridal'] as const;

export const galleryCategories = ['All', 'Hair', 'Makeup', 'Beauty', 'Salon', 'Bridal', 'Interior'] as const;

export const galleryItems = [
  {
    id: 1,
    category: 'Interior',
    src: 'https://images.pexels.com/photos/13068377/pexels-photo-13068377.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Chic modern beauty salon with elegant black and white decor',
    span: 'tall',
  },
  {
    id: 2,
    category: 'Hair',
    src: 'https://images.pexels.com/photos/10318040/pexels-photo-10318040.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Close-up of hands styling long brown hair with a curling iron',
    span: 'normal',
  },
  {
    id: 3,
    category: 'Makeup',
    src: 'https://images.pexels.com/photos/17387800/pexels-photo-17387800.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Close-up portrait of a woman with striking elegant makeup',
    span: 'normal',
  },
  {
    id: 4,
    category: 'Salon',
    src: 'https://images.pexels.com/photos/7195809/pexels-photo-7195809.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'White reception counter with flowers in a stylish beauty salon',
    span: 'wide',
  },
  {
    id: 5,
    category: 'Bridal',
    src: 'https://images.pexels.com/photos/37710473/pexels-photo-37710473.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Bride in a white robe getting makeup applied by an artist',
    span: 'tall',
  },
  {
    id: 6,
    category: 'Beauty',
    src: 'https://images.pexels.com/photos/3865548/pexels-photo-3865548.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Woman enjoying a relaxing facial treatment at a spa',
    span: 'normal',
  },
  {
    id: 7,
    category: 'Interior',
    src: 'https://images.pexels.com/photos/7750114/pexels-photo-7750114.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Spacious contemporary beauty salon interior with mirrors and seating',
    span: 'wide',
  },
  {
    id: 8,
    category: 'Hair',
    src: 'https://images.pexels.com/photos/15868761/pexels-photo-15868761.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Woman with a stylish haircut sitting in a modern salon',
    span: 'normal',
  },
  {
    id: 9,
    category: 'Makeup',
    src: 'https://images.pexels.com/photos/29588095/pexels-photo-29588095.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Portrait of a woman holding makeup brushes in soft lighting',
    span: 'normal',
  },
  {
    id: 10,
    category: 'Salon',
    src: 'https://images.pexels.com/photos/7750124/pexels-photo-7750124.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Bright elegant hair salon interior with round mirrors',
    span: 'wide',
  },
  {
    id: 11,
    category: 'Bridal',
    src: 'https://images.pexels.com/photos/35538643/pexels-photo-35538643.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Makeup artist applying lipstick to a bride before her wedding',
    span: 'tall',
  },
  {
    id: 12,
    category: 'Beauty',
    src: 'https://images.pexels.com/photos/37240340/pexels-photo-37240340.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Woman receiving a serene facial massage in a spa setting',
    span: 'normal',
  },
  {
    id: 13,
    category: 'Interior',
    src: 'https://images.pexels.com/photos/7750137/pexels-photo-7750137.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Spacious salon with black leather chairs and large glass windows',
    span: 'wide',
  },
  {
    id: 14,
    category: 'Hair',
    src: 'https://images.pexels.com/photos/8867400/pexels-photo-8867400.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Stylist focusing as they style a clients hair in a salon',
    span: 'normal',
  },
  {
    id: 15,
    category: 'Makeup',
    src: 'https://images.pexels.com/photos/7866491/pexels-photo-7866491.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Woman with elegant makeup and a luxurious pearl necklace',
    span: 'normal',
  },
  {
    id: 16,
    category: 'Salon',
    src: 'https://images.pexels.com/photos/7750108/pexels-photo-7750108.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Contemporary salon interior with sleek chairs and illuminated vanity mirrors',
    span: 'wide',
  },
  {
    id: 17,
    category: 'Bridal',
    src: 'https://images.pexels.com/photos/9899414/pexels-photo-9899414.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Bride in a lace wedding dress with red lipstick exuding elegance',
    span: 'tall',
  },
  {
    id: 18,
    category: 'Beauty',
    src: 'https://images.pexels.com/photos/31205535/pexels-photo-31205535.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Elegant young woman in soft focus portrait with warm lighting',
    span: 'normal',
  },
] as const;

export const whyChooseUs = [
  {
    icon: 'Sparkles',
    title: 'Personalized Beauty Experience',
    description:
      'Every visit is tailored to your unique style, preferences, and beauty goals — no two experiences are the same.',
  },
  {
    icon: 'Heart',
    title: 'Elegant & Relaxing Environment',
    description:
      'Step into a calm, welcoming space designed to help you unwind and feel pampered from the moment you arrive.',
  },
  {
    icon: 'Award',
    title: 'Professional Service',
    description:
      'Our team is dedicated to delivering quality beauty services with care, attention to detail, and professionalism.',
  },
  {
    icon: 'Smile',
    title: 'Customer-Focused Approach',
    description:
      'Your comfort and satisfaction are at the heart of everything we do. We listen, we care, and we deliver.',
  },
] as const;

export const trustItems = [
  { label: 'Rating', value: '4.7 / 5', sublabel: 'Based on 6 reviews' },
  { label: 'Reviews', value: '6', sublabel: 'Happy customers' },
  { label: 'Location', value: 'Karachi', sublabel: 'Baldia Town' },
  { label: 'Availability', value: 'Open', sublabel: 'Appointments available' },
] as const;
