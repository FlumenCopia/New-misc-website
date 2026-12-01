export default function manifest() {
  return {
    name: 'MiscArchive — Digital Marketing, Web & Mobile App Agency',
    short_name: 'MiscArchive',
    description:
      'Digital marketing, SEO, AEO, web development, mobile app development, and branding agency in Thiruvananthapuram, Kerala, India.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#f5a623',
    icons: [
      {
        src: '/assets/images/logo22.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/assets/images/logo22.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
