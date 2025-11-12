const fs = require("fs")
const path = require("path")

console.log("🔍 LatePlate Finder - Styling Setup Checker")
console.log("==========================================")

const checks = []

// Check 1: Tailwind CSS configuration
console.log("1️⃣ Checking Tailwind CSS configuration...")
if (fs.existsSync("tailwind.config.ts")) {
  checks.push({ name: "Tailwind Config", status: "✅ Found", file: "tailwind.config.ts" })
} else if (fs.existsSync("tailwind.config.js")) {
  checks.push({ name: "Tailwind Config", status: "✅ Found", file: "tailwind.config.js" })
} else {
  checks.push({ name: "Tailwind Config", status: "❌ Missing", file: "tailwind.config.ts/js" })
}

// Check 2: Global CSS file
console.log("2️⃣ Checking global CSS file...")
if (fs.existsSync("app/globals.css")) {
  const cssContent = fs.readFileSync("app/globals.css", "utf8")
  if (
    cssContent.includes("@tailwind base") &&
    cssContent.includes("@tailwind components") &&
    cssContent.includes("@tailwind utilities")
  ) {
    checks.push({ name: "Global CSS", status: "✅ Configured", file: "app/globals.css" })
  } else {
    checks.push({ name: "Global CSS", status: "⚠️  Missing Tailwind directives", file: "app/globals.css" })
  }
} else {
  checks.push({ name: "Global CSS", status: "❌ Missing", file: "app/globals.css" })
}

// Check 3: Layout file imports CSS
console.log("3️⃣ Checking layout CSS import...")
if (fs.existsSync("app/layout.tsx")) {
  const layoutContent = fs.readFileSync("app/layout.tsx", "utf8")
  if (layoutContent.includes("./globals.css")) {
    checks.push({ name: "Layout CSS Import", status: "✅ Imported", file: "app/layout.tsx" })
  } else {
    checks.push({ name: "Layout CSS Import", status: "❌ Not imported", file: "app/layout.tsx" })
  }
} else {
  checks.push({ name: "Layout File", status: "❌ Missing", file: "app/layout.tsx" })
}

// Check 4: TypeScript configuration
console.log("4️⃣ Checking TypeScript configuration...")
if (fs.existsSync("tsconfig.json")) {
  const tsConfig = JSON.parse(fs.readFileSync("tsconfig.json", "utf8"))
  if (tsConfig.compilerOptions && tsConfig.compilerOptions.baseUrl && tsConfig.compilerOptions.paths) {
    checks.push({ name: "TypeScript Config", status: "✅ Configured", file: "tsconfig.json" })
  } else {
    checks.push({ name: "TypeScript Config", status: "⚠️  Missing path mapping", file: "tsconfig.json" })
  }
} else {
  checks.push({ name: "TypeScript Config", status: "❌ Missing", file: "tsconfig.json" })
}

// Check 5: UI Components
console.log("5️⃣ Checking UI components...")
const uiComponents = ["button", "card", "dialog", "input", "label"]
const missingComponents = []

for (const component of uiComponents) {
  if (!fs.existsSync(`components/ui/${component}.tsx`)) {
    missingComponents.push(component)
  }
}

if (missingComponents.length === 0) {
  checks.push({ name: "UI Components", status: "✅ All present", file: "components/ui/*" })
} else {
  checks.push({ name: "UI Components", status: `⚠️  Missing: ${missingComponents.join(", ")}`, file: "components/ui/*" })
}

// Check 6: Package.json dependencies
console.log("6️⃣ Checking package dependencies...")
if (fs.existsSync("package.json")) {
  const packageJson = JSON.parse(fs.readFileSync("package.json", "utf8"))
  const requiredDeps = ["tailwindcss", "class-variance-authority", "clsx", "tailwind-merge"]
  const missingDeps = requiredDeps.filter(
    (dep) => !packageJson.dependencies?.[dep] && !packageJson.devDependencies?.[dep],
  )

  if (missingDeps.length === 0) {
    checks.push({ name: "Dependencies", status: "✅ All installed", file: "package.json" })
  } else {
    checks.push({ name: "Dependencies", status: `⚠️  Missing: ${missingDeps.join(", ")}`, file: "package.json" })
  }
} else {
  checks.push({ name: "Package.json", status: "❌ Missing", file: "package.json" })
}

// Display results
console.log("\n📊 STYLING SETUP REPORT")
console.log("========================")

checks.forEach((check, index) => {
  console.log(`${index + 1}. ${check.name}: ${check.status}`)
  console.log(`   File: ${check.file}`)
})

// Summary
const passed = checks.filter((check) => check.status.includes("✅")).length
const warnings = checks.filter((check) => check.status.includes("⚠️")).length
const failed = checks.filter((check) => check.status.includes("❌")).length

console.log("\n📈 SUMMARY")
console.log("==========")
console.log(`✅ Passed: ${passed}`)
console.log(`⚠️  Warnings: ${warnings}`)
console.log(`❌ Failed: ${failed}`)

if (failed > 0 || warnings > 0) {
  console.log("\n🔧 RECOMMENDATIONS")
  console.log("==================")
  console.log("1. Run: scripts/fix-styling-issues.js")
  console.log("2. Restart development server")
  console.log("3. Hard refresh browser")
} else {
  console.log("\n🎉 All styling setup checks passed!")
  console.log("If you're still seeing plain HTML, try:")
  console.log("1. Hard refresh browser (Ctrl+Shift+R)")
  console.log("2. Restart development server")
}
