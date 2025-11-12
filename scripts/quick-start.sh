#!/bin/bash

echo "🚀 LatePlate Finder Quick Start"

# Check if .env.local exists
if [ ! -f .env.local ]; then
    echo "📝 Creating .env.local file..."
    cat > .env.local << EOL
# Authentication
JWT_SECRET=your-super-secret-jwt-key-here-make-it-long-and-random-$(date +%s)
NEXTAUTH_SECRET=your-nextauth-secret-here-$(date +%s)

# Database
MONGODB_URI=mongodb://localhost:27017/lateplate-finder

# Google Maps API
NEXT_PUBLIC_GOOGLE_PLACES_API_KEY=your-google-places-api-key
GOOGLE_PLACES_API_KEY=your-google-places-api-key

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Weather API
OPENWEATHER_API_KEY=your-openweather-api-key
EOL
    echo "✅ Created .env.local - Please add your API keys!"
fi

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Start development server
echo "🌟 Starting development server..."
npm run dev
