# LatePlate Finder - Installation & Testing Guide

## Quick Fix for Module Resolution Issues

If you're experiencing "Module not found" errors, follow these steps:

### 1. Install Missing Dependencies

\`\`\`bash
npm install
\`\`\`

If you still get errors, try clearing the cache and reinstalling:

\`\`\`bash
rm -rf node_modules package-lock.json .next
npm install
\`\`\`

### 2. Verify Environment Setup

Create a `.env.local` file in the root directory with the following variables:

\`\`\`env
# Authentication
JWT_SECRET=your-super-secret-jwt-key-here-make-it-long-and-random
NEXTAUTH_SECRET=your-nextauth-secret-here

# Database
MONGODB_URI=mongodb://localhost:27017/lateplate-finder

# Google Maps API (for location services)
NEXT_PUBLIC_GOOGLE_PLACES_API_KEY=your-google-places-api-key
GOOGLE_PLACES_API_KEY=your-google-places-api-key

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Weather API (optional)
OPENWEATHER_API_KEY=your-openweather-api-key
\`\`\`

### 3. Run Development Server

\`\`\`bash
npm run dev
\`\`\`

The application should now start without module resolution errors.

## Common Issues & Solutions

### Issue: "Module not found: Can't resolve '@/components/ui/button'"

**Solution:** The TypeScript configuration has been updated with proper path mapping. Restart your development server:

\`\`\`bash
# Stop the server (Ctrl+C)
npm run dev
\`\`\`

### Issue: Components not rendering properly

**Solution:** Clear Next.js cache:

\`\`\`bash
rm -rf .next
npm run dev
\`\`\`

### Issue: Tailwind styles not applying

**Solution:** Ensure all component files are included in the Tailwind content paths. The configuration is already set up correctly.

## Testing the Application

### 1. Manual Testing

Once the server is running, test these core features:

1. **Homepage** - Visit `http://localhost:3000`
   - Location selector should work
   - Weather recommendations should load
   - Navigation should be functional

2. **Authentication** - Visit `http://localhost:3000/auth/login`
   - Login form should render
   - Sign up should work

3. **Restaurant Search** - Visit `http://localhost:3000/restaurants`
   - Search functionality should work
   - Location-based results should appear

4. **Recipe Recommendations** - Visit `http://localhost:3000/recipes`
   - Recipe cards should display
   - Filtering should work

### 2. Automated Testing

Run the test suite:

\`\`\`bash
# Unit tests
npm run test

# End-to-end tests
npm run test:e2e

# All tests
npm run test:all
\`\`\`

## Project Structure

\`\`\`
├── app/                    # Next.js app directory
│   ├── auth/              # Authentication pages
│   ├── restaurants/       # Restaurant search
│   ├── recipes/           # Recipe recommendations
│   ├── grocery/           # Grocery store finder
│   └── api/               # API routes
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   └── providers/        # Context providers
├── lib/                  # Utility functions
├── scripts/              # Database and test scripts
└── tests/                # Test files
\`\`\`

## Features Overview

- **Restaurant Finder**: Location-based restaurant search with filters
- **Recipe Recommendations**: AI-powered recipe suggestions based on ingredients
- **Grocery Store Finder**: 24/7 grocery store locator
- **Weather Integration**: Weather-based food recommendations
- **User Analytics**: Personal food preference tracking
- **Admin Dashboard**: Analytics and user management

## Next Steps

1. Set up your MongoDB database
2. Configure Google Places API for location services
3. Add weather API key for weather recommendations
4. Run the test suite to ensure everything works
5. Start developing new features!

## Support

If you continue to experience issues:

1. Check that all dependencies are installed: `npm list`
2. Verify Node.js version: `node --version` (should be 18+)
3. Clear all caches: `rm -rf node_modules .next package-lock.json && npm install`
4. Restart your IDE/editor
5. Check the browser console for additional error details
