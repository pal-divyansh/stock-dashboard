#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🔍 Verifying Stock Market Dashboard Setup...\n');

const checks = {
  passed: 0,
  failed: 0,
  warnings: 0
};

function checkFile(filePath, description) {
  if (fs.existsSync(filePath)) {
    console.log(`✅ ${description}`);
    checks.passed++;
    return true;
  } else {
    console.log(`❌ ${description}`);
    checks.failed++;
    return false;
  }
}

function checkDirectory(dirPath, description) {
  if (fs.existsSync(dirPath) && fs.statSync(dirPath).isDirectory()) {
    console.log(`✅ ${description}`);
    checks.passed++;
    return true;
  } else {
    console.log(`❌ ${description}`);
    checks.failed++;
    return false;
  }
}

function checkPackageJson(filePath, description) {
  try {
    const pkg = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    const hasScripts = pkg.scripts && Object.keys(pkg.scripts).length > 0;
    const hasDeps = pkg.dependencies && Object.keys(pkg.dependencies).length > 0;
    
    if (hasScripts && hasDeps) {
      console.log(`✅ ${description}`);
      checks.passed++;
      return true;
    } else {
      console.log(`⚠️  ${description} - Missing scripts or dependencies`);
      checks.warnings++;
      return false;
    }
  } catch (err) {
    console.log(`❌ ${description} - Invalid JSON`);
    checks.failed++;
    return false;
  }
}

console.log('📁 Backend Files:');
console.log('─────────────────');
checkFile('./backend/server.js', 'Backend server file');
checkFile('./backend/.env', 'Backend environment file');
checkPackageJson('./backend/package.json', 'Backend package.json');
checkDirectory('./backend/config', 'Config directory');
checkDirectory('./backend/controllers', 'Controllers directory');
checkDirectory('./backend/models', 'Models directory');
checkDirectory('./backend/routes', 'Routes directory');
checkDirectory('./backend/middleware', 'Middleware directory');
checkDirectory('./backend/utils', 'Utils directory');
checkFile('./backend/config/db.js', 'Database config');
checkFile('./backend/models/User.js', 'User model');
checkFile('./backend/models/Stock.js', 'Stock model');
checkFile('./backend/utils/priceSimulator.js', 'Price simulator');

console.log('\n📁 Frontend Files:');
console.log('─────────────────');
checkFile('./frontend/index.html', 'Frontend HTML file');
checkPackageJson('./frontend/package.json', 'Frontend package.json');
checkFile('./frontend/vite.config.js', 'Vite config');
checkFile('./frontend/tailwind.config.js', 'Tailwind config');
checkFile('./frontend/src/App.jsx', 'Main App component');
checkFile('./frontend/src/main.jsx', 'Entry point');
checkFile('./frontend/src/index.css', 'Main CSS file');
checkDirectory('./frontend/src/components', 'Components directory');
checkDirectory('./frontend/src/pages', 'Pages directory');
checkDirectory('./frontend/src/context', 'Context directory');
checkDirectory('./frontend/src/utils', 'Utils directory');

console.log('\n📁 Documentation:');
console.log('─────────────────');
checkFile('./README.md', 'Main README');
checkFile('./QUICKSTART.md', 'Quick start guide');
checkFile('./MONGODB_SETUP.md', 'MongoDB setup guide');
checkFile('./PROJECT_SUMMARY.md', 'Project summary');
checkFile('./.gitignore', 'Git ignore file');

console.log('\n📦 Dependencies Check:');
console.log('─────────────────────');

// Check if node_modules exist
const backendModules = fs.existsSync('./backend/node_modules');
const frontendModules = fs.existsSync('./frontend/node_modules');

if (backendModules) {
  console.log('✅ Backend dependencies installed');
  checks.passed++;
} else {
  console.log('⚠️  Backend dependencies not installed - Run: cd backend && npm install');
  checks.warnings++;
}

if (frontendModules) {
  console.log('✅ Frontend dependencies installed');
  checks.passed++;
} else {
  console.log('⚠️  Frontend dependencies not installed - Run: cd frontend && npm install');
  checks.warnings++;
}

console.log('\n' + '═'.repeat(50));
console.log('📊 Verification Summary:');
console.log('═'.repeat(50));
console.log(`✅ Passed: ${checks.passed}`);
console.log(`⚠️  Warnings: ${checks.warnings}`);
console.log(`❌ Failed: ${checks.failed}`);
console.log('═'.repeat(50));

if (checks.failed === 0 && checks.warnings === 0) {
  console.log('\n🎉 Perfect! Your setup is complete and ready to run!');
  console.log('\n📖 Next Steps:');
  console.log('   1. Setup MongoDB (see MONGODB_SETUP.md)');
  console.log('   2. Start backend: cd backend && npm run dev');
  console.log('   3. Start frontend: cd frontend && npm run dev');
  console.log('   4. Open http://localhost:5173\n');
} else if (checks.failed === 0) {
  console.log('\n✅ Setup is mostly complete!');
  console.log('⚠️  Please address the warnings above before running.\n');
} else {
  console.log('\n❌ Setup incomplete. Please fix the failed checks above.\n');
}

process.exit(checks.failed > 0 ? 1 : 0);
