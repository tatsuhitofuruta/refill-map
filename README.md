# Refill Map - Water Refill Stations in Japan

A web application to help tourists and locals find free water refill stations across Japan, reducing single-use plastic bottle waste.

## Features

- **Interactive Map**: Browse water refill stations on an interactive map powered by Leaflet
- **Station Details**: View detailed information about each refill station including:
  - Location and address
  - Opening hours
  - Station type (public, cafe, restaurant, hotel, etc.)
  - Verification status
  - Number of refills
- **Eco Impact Tracking**: Track your environmental impact
  - Total refills
  - Plastic bottles saved
  - CO₂ emissions reduced
  - Plastic waste prevented
- **Multi-language Support**: Available in English and Japanese
- **Social Sharing**: Share your environmental impact on social media
- **Filter Options**: Filter stations by type and verification status
- **Mobile Responsive**: Works seamlessly on desktop and mobile devices

## Technologies Used

- **Next.js 15**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **Leaflet**: Interactive map library
- **next-intl**: Internationalization (i18n)
- **React**: UI library

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/tatsuhitofuruta/refill-map.git
cd refill-map
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000/en](http://localhost:3000/en) or [http://localhost:3000/ja](http://localhost:3000/ja) in your browser

## Project Structure

```
refill-map/
├── app/
│   ├── [locale]/          # Localized routes
│   │   ├── layout.tsx     # Locale-specific layout
│   │   └── page.tsx       # Main page
│   ├── globals.css        # Global styles
│   └── layout.tsx         # Root layout
├── components/
│   ├── FilterPanel.tsx    # Station filter component
│   ├── Header.tsx         # Header with language switcher
│   ├── Map.tsx           # Leaflet map component
│   ├── StationCard.tsx   # Station details card
│   └── StatsCard.tsx     # User statistics card
├── data/
│   └── waterStations.ts  # Sample water station data
├── messages/
│   ├── en.json           # English translations
│   └── ja.json           # Japanese translations
├── types/
│   └── index.ts          # TypeScript type definitions
├── i18n.ts               # i18n configuration
├── middleware.ts         # Next.js middleware for i18n
└── package.json
```

## Adding Water Stations

To add new water stations, edit the `data/waterStations.ts` file:

```typescript
{
  id: 'unique-id',
  name: '日本語名',
  nameEn: 'English Name',
  latitude: 35.6812,
  longitude: 139.7671,
  address: '日本語住所',
  addressEn: 'English Address',
  type: 'public', // or 'restaurant', 'cafe', 'hotel', 'station', 'other'
  openingHours: '9:00-17:00',
  description: '日本語説明',
  descriptionEn: 'English description',
  verified: true,
  addedAt: '2024-01-01',
  refillCount: 0
}
```

## Benchmarks

This project is inspired by:
- [MyMizu](https://www.mymizu.co/) - Water refill app for Japan
- [Refill UK](https://www.refill.org.uk/) - UK's water refill scheme

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Future Enhancements

- [ ] User authentication
- [ ] User-submitted stations
- [ ] Station verification system
- [ ] Mobile app (React Native)
- [ ] API backend
- [ ] Database integration
- [ ] Search functionality
- [ ] Directions integration
- [ ] Offline support (PWA)
- [ ] More languages support

## License

MIT License

## Contact

For questions or suggestions, please open an issue on GitHub.

---

**Reduce plastic waste, one refill at a time! 💧🌍**
