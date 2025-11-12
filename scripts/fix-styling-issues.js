const { execSync } = require("child_process")
const fs = require("fs")

console.log("🎨 LatePlate Finder - Styling Fix Script")
console.log("=====================================")

try {
  // Step 1: Clear Next.js cache
  console.log("📁 Clearing Next.js cache...")
  try {
    if (fs.existsSync(".next")) {
      fs.rmSync(".next", { recursive: true, force: true })
      console.log("✅ Next.js cache cleared")
    }
  } catch (error) {
    console.log("⚠️  Could not clear .next cache:", error)
  }

  // Step 2: Clear node_modules and package-lock
  console.log("📦 Clearing node_modules...")
  try {
    if (fs.existsSync("node_modules")) {
      fs.rmSync("node_modules", { recursive: true, force: true })
      console.log("✅ node_modules cleared")
    }
    if (fs.existsSync("package-lock.json")) {
      fs.unlinkSync("package-lock.json")
      console.log("✅ package-lock.json removed")
    }
  } catch (error) {
    console.log("⚠️  Could not clear node_modules:", error)
  }

  // Step 3: Reinstall dependencies
  console.log("📥 Reinstalling dependencies...")
  execSync("npm install", { stdio: "inherit" })
  console.log("✅ Dependencies reinstalled")

  // Step 4: Rebuild Tailwind CSS
  console.log("🎨 Rebuilding Tailwind CSS...")
  execSync("npx tailwindcss -i ./app/globals.css -o ./public/styles.css --watch=false", { stdio: "inherit" })
  console.log("✅ Tailwind CSS rebuilt")

  // Step 5: Verify critical files exist
  console.log("🔍 Verifying critical files...")
  const criticalFiles = ["app/globals.css", "tailwind.config.ts", "tsconfig.json", "next.config.mjs"]

  for (const file of criticalFiles) {
    if (fs.existsSync(file)) {
      console.log(`✅ ${file} exists`)
    } else {
      console.log(`❌ ${file} missing`)
    }
  }

  console.log("\n🎉 Styling fix completed successfully!")
  console.log("\n📋 Next steps:")
  console.log("1. Run: npm run dev")
  console.log("2. Open your browser to http://localhost:3000")
  console.log("3. Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)")
  console.log("4. The beautiful styled interface should now appear!")
} catch (error) {
  console.error("❌ Error during styling fix:", error)
  console.log("\n🔧 Manual troubleshooting:")
  console.log("1. Delete .next folder manually")
  console.log("2. Delete node_modules folder manually")
  console.log("3. Run: npm install")
  console.log("4. Run: npm run dev")
  console.log("5. Hard refresh your browser")
}
