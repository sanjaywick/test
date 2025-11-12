#!/bin/bash

echo "🎨 Fixing LatePlate Finder Styling Issues..."

# Clear Next.js cache
echo "🧹 Clearing Next.js cache..."
rm -rf .next
rm -rf node_modules/.cache

# Clear npm cache
echo "🧹 Clearing npm cache..."
npm cache clean --force

# Reinstall dependencies
echo "📦 Reinstalling dependencies..."
npm install

# Rebuild Tailwind CSS
echo "🎨 Rebuilding Tailwind CSS..."
npx tailwindcss -i ./app/globals.css -o ./public/styles.css --watch=false

# Start development server
echo "🚀 Starting development server..."
echo "If styles still don't load, try:"
echo "1. Hard refresh your browser (Ctrl+F5 or Cmd+Shift+R)"
echo "2. Clear browser cache"
echo "3. Check browser developer tools for CSS loading errors"

npm run dev
