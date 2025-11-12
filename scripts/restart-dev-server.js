const { execSync, spawn } = require("child_process")
const fs = require("fs")

console.log("🚀 LatePlate Finder - Development Server Restart")
console.log("===============================================")

try {
  // Step 1: Kill existing Next.js processes
  console.log("🔄 Stopping existing development servers...")
  try {
    // Kill processes on port 3000
    if (process.platform === "win32") {
      execSync("taskkill /f /im node.exe", { stdio: "ignore" })
    } else {
      execSync("pkill -f 'next dev' || true", { stdio: "ignore" })
      execSync("lsof -ti:3000 | xargs kill -9 || true", { stdio: "ignore" })
    }
    console.log("✅ Existing servers stopped")
  } catch (error) {
    console.log("⚠️  No existing servers to stop")
  }

  // Step 2: Clear browser cache instructions
  console.log("🧹 Browser cache clearing instructions:")
  console.log("- Chrome/Edge: Ctrl+Shift+R (Cmd+Shift+R on Mac)")
  console.log("- Firefox: Ctrl+F5 (Cmd+Shift+R on Mac)")
  console.log("- Safari: Cmd+Option+R")

  // Step 3: Start development server
  console.log("🚀 Starting fresh development server...")
  console.log("📍 Server will be available at: http://localhost:3000")
  console.log("⏳ Please wait for compilation to complete...")

  // Start the development server
  const devServer = spawn("npm", ["run", "dev"], {
    stdio: "inherit",
    shell: true,
  })

  // Handle server events
  devServer.on("error", (error) => {
    console.error("❌ Failed to start development server:", error)
  })

  devServer.on("close", (code) => {
    console.log(`🔄 Development server exited with code ${code}`)
  })

  // Keep the process running
  process.on("SIGINT", () => {
    console.log("\n🛑 Shutting down development server...")
    devServer.kill("SIGINT")
    process.exit(0)
  })
} catch (error) {
  console.error("❌ Error restarting development server:", error)
  console.log("\n🔧 Manual restart:")
  console.log("1. Press Ctrl+C to stop current server")
  console.log("2. Run: npm run dev")
  console.log("3. Wait for compilation")
  console.log("4. Hard refresh browser")
}
