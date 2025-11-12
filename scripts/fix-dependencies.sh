#!/bin/bash

echo "🔧 Fixing LatePlate Finder Dependencies..."

# Remove existing installations
echo "📦 Cleaning existing installations..."
rm -rf node_modules
rm -f package-lock.json
rm -rf .next

# Clear npm cache
echo "🧹 Clearing npm cache..."
npm cache clean --force

# Install dependencies
echo "⬇️ Installing dependencies..."
npm install

# Verify critical packages
echo "✅ Verifying critical packages..."
npm list @radix-ui/react-slot
npm list class-variance-authority
npm list tailwind-merge
npm list framer-motion

# Build the project to check for issues
echo "🏗️ Testing build..."
npm run build

echo "✨ Dependencies fixed! You can now run 'npm run dev'"
