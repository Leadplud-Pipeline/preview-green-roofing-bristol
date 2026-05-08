export interface GalleryImage {
  src: string;
  alt: string;
  title: string;
  width: number;
  height: number;
  loading: "eager" | "lazy";
  fetchPriority?: "high";
}

export const galleryImages: GalleryImage[] = [
  {
    src: 'https://greenroofingbristol.com/wp-content/uploads/2025/12/accreds-new.webp',
    alt: 'Work completed by Green Roofing (Bristol) in Bristol',
    title: 'Roofers Project 1',
    width: 800,
    height: 600,
    loading: "eager",
  },
  {
    src: 'https://greenroofingbristol.com/wp-content/uploads/2025/12/insulation-1.webp',
    alt: 'Work completed by Green Roofing (Bristol) in Bristol',
    title: 'Roofers Project 2',
    width: 800,
    height: 600,
    loading: "lazy",
  },
  {
    src: 'https://greenroofingbristol.com/wp-content/uploads/2025/10/roof-new-1-1.jpeg',
    alt: 'Work completed by Green Roofing (Bristol) in Bristol',
    title: 'Roofers Project 3',
    width: 800,
    height: 600,
    loading: "lazy",
  },
  {
    src: 'https://greenroofingbristol.com/wp-content/uploads/2025/12/gallery-012.webp',
    alt: 'Work completed by Green Roofing (Bristol) in Bristol',
    title: 'Roofers Project 4',
    width: 800,
    height: 600,
    loading: "lazy",
  },
  {
    src: 'https://greenroofingbristol.com/wp-content/uploads/2025/10/roof-4-new.webp',
    alt: 'Work completed by Green Roofing (Bristol) in Bristol',
    title: 'Roofers Project 5',
    width: 800,
    height: 600,
    loading: "lazy",
  },
  {
    src: 'https://greenroofingbristol.com/wp-content/uploads/2025/12/accreds-new-480x147.webp',
    alt: 'Work completed by Green Roofing (Bristol) in Bristol',
    title: 'Roofers Project 6',
    width: 800,
    height: 600,
    loading: "lazy",
  },
  {
    src: 'https://greenroofingbristol.com/wp-content/uploads/2025/12/insulation-1-480x273.webp',
    alt: 'Work completed by Green Roofing (Bristol) in Bristol',
    title: 'Roofers Project 7',
    width: 800,
    height: 600,
    loading: "lazy",
  },
  {
    src: 'https://greenroofingbristol.com/wp-content/uploads/2025/10/roof-new-1-1-480x470.jpeg',
    alt: 'Work completed by Green Roofing (Bristol) in Bristol',
    title: 'Roofers Project 8',
    width: 800,
    height: 600,
    loading: "lazy",
  }
];

export const homepageGalleryImages = galleryImages.slice(0, 4);
