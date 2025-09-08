# Professional Cleaning Services Landing Page

A modern, responsive landing page for a professional cleaning services company built with Next.js 15, Tailwind CSS 4, and TypeScript.

## Features

- **Multi-language Support**: English and Czech with flag-based language switcher
- **Service Packages**: Predefined cleaning packages with pricing
- **Custom Package Builder**: Allows customers to build their own cleaning package
- **Company Quote Form**: Special form for business cleaning requests
- **Shopping Cart**: Add packages to cart with date selection (minimum 7 days in advance)
- **Currency Support**: USD for English, CZK for Czech customers
- **Responsive Design**: Mobile-friendly layout
- **Animations**: Smooth animations using Framer Motion
- **Date Picker**: React Day Picker for selecting cleaning dates
- **Supabase Integration**: Database schema included for data storage

## Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd next-landing-clean
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.local.example .env.local
# Edit .env.local with your Supabase credentials
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                 # Next.js app directory
│   ├── bundles/         # Main bundles page
│   ├── api/             # API routes
│   └── ...              # Other pages
├── components/          # React components
├── context/             # React context providers
├── hooks/               # Custom hooks
├── lib/                 # Utility functions and types
└── styles/              # Global styles
```

## Key Components

### DefaultBundles
The main service packages page with:
- Language switcher with flags
- Package cards with pricing and features
- Starter kit option
- Date selection for booking (minimum 7 days in advance)
- Currency conversion (USD/CZK)

### CustomPackageBuilder
Allows customers to create custom cleaning packages:
- Service selection checkboxes
- Property details form
- Date selection
- Special requirements textarea

### CompanyQuoteForm
Special form for business customers:
- Company information fields
- Property type and size
- Employee count
- Special requirements
- Date selection

### Cart System
Global cart context with:
- Add/remove items
- Quantity management
- Price calculation
- Cart modal

## Supabase Integration

The project includes a complete Supabase schema with tables for:
- Cleaning packages
- Starter kits
- Custom services
- Cart items
- Company quote requests
- Custom package requests

To use with Supabase:
1. Create a Supabase project
2. Run the schema.sql file in the Supabase SQL editor
3. Update .env.local with your project credentials

## Styling

The project uses Tailwind CSS 4 with:
- Modern, clean design
- Responsive breakpoints
- Custom color palette
- Smooth animations
- Accessible components

## Dependencies

- Next.js 15
- React 18
- TypeScript
- Tailwind CSS 4
- Framer Motion
- React Day Picker
- Supabase Client
- Date-fns

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run Biome linter
- `npm run format` - Format code with Biome

### Code Quality

- Biome for linting and formatting
- TypeScript for type safety
- Strict component structure
- Reusable hooks and context

## Deployment

The project can be deployed to any platform that supports Next.js:
- Vercel (recommended)
- Netlify
- AWS
- Google Cloud
- etc.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## License

This project is licensed under the MIT License.