#!/usr/bin/env node

import { execSync } from 'child_process';
import { existsSync, copyFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Colors for console output
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  red: '\x1b[31m',
  cyan: '\x1b[36m',
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function exec(command, options = {}) {
  try {
    return execSync(command, { 
      stdio: 'inherit', 
      encoding: 'utf8',
      ...options 
    });
  } catch (error) {
    throw new Error(`Command failed: ${command}`);
  }
}

function execSilent(command) {
  try {
    return execSync(command, { 
      stdio: 'pipe', 
      encoding: 'utf8' 
    });
  } catch (error) {
    return null;
  }
}

function checkSurgeInstalled() {
  try {
    const result = execSilent('surge --version');
    return result !== null && result.trim().length > 0;
  } catch (error) {
    return false;
  }
}

function installSurge() {
  log('Installing Surge globally...', 'yellow');
  exec('npm install -g surge');
  log('Surge installed successfully!', 'green');
}

function checkSurgeLogin() {
  try {
    // Check if user is logged in by trying to get token
    const result = execSilent('surge whoami');
    if (result && result.trim()) {
      return true;
    }
    return false;
  } catch (error) {
    return false;
  }
}

async function promptLogin() {
  log('\n🔐 Surge Login Required', 'cyan');
  log('Surge will prompt you for login credentials interactively.', 'yellow');
  log('Please follow the prompts...\n', 'yellow');
  
  try {
    // Surge handles login interactively
    exec('surge login', { stdio: 'inherit' });
    log('\n✓ Login successful!', 'green');
    return true;
  } catch (error) {
    log('\n❌ Login failed or cancelled.', 'red');
    return false;
  }
}

function deployToSurge(domain) {
  const distPath = join(__dirname, 'dist');
  
  if (!existsSync(distPath)) {
    log('Error: dist folder not found!', 'red');
    log('Please run "npm run build" first.', 'yellow');
    process.exit(1);
  }

  // Create 200.html for Surge SPA routing (fallback for all routes)
  const indexHtmlPath = join(distPath, 'index.html');
  const fallbackHtmlPath = join(distPath, '200.html');
  if (existsSync(indexHtmlPath) && !existsSync(fallbackHtmlPath)) {
    copyFileSync(indexHtmlPath, fallbackHtmlPath);
    log('✓ Created 200.html for SPA routing', 'green');
  }

  log(`\n🚀 Deploying to Surge...`, 'cyan');
  log(`Domain: ${domain}`, 'blue');
  log(`Source: ${distPath}`, 'blue');
  log(`Note: If domain is taken, Surge will automatically append a suffix.\n`, 'yellow');

  try {
    // Deploy to Surge - it will handle domain conflicts automatically
    exec(`surge ${distPath} ${domain}`, { stdio: 'inherit' });
    
    log('\n✅ Deployment successful!', 'green');
    log(`\n🌐 Your site is now live!`, 'green');
    log(`📋 Check the URL above for your deployment link.`, 'cyan');
    
  } catch (error) {
    log('\n❌ Deployment failed!', 'red');
    log(error.message, 'red');
    process.exit(1);
  }
}

async function main() {
  log('\n' + '='.repeat(50), 'cyan');
  log('   Surge Deployment Script', 'cyan');
  log('='.repeat(50) + '\n', 'cyan');

  // Step 1: Check and install Surge
  if (!checkSurgeInstalled()) {
    log('Surge not found. Installing...', 'yellow');
    installSurge();
  } else {
    log('✓ Surge is installed', 'green');
  }

  // Step 2: Check login status
  if (!checkSurgeLogin()) {
    log('You are not logged in to Surge.', 'yellow');
    const loggedIn = await promptLogin();
    if (!loggedIn) {
      log('\nPlease login manually using: surge login', 'yellow');
      process.exit(1);
    }
  } else {
    log('✓ Surge login verified', 'green');
  }

  // Step 3: Build the project
  log('\n📦 Building project...', 'cyan');
  try {
    exec('npm run build');
    log('✓ Build completed successfully!', 'green');
  } catch (error) {
    log('❌ Build failed!', 'red');
    process.exit(1);
  }

  // Step 4: Deploy to Surge
  const domain = 'artiphishell-preview.surge.sh';
  deployToSurge(domain);

  log('\n' + '='.repeat(50), 'green');
  log('   Deployment Complete!', 'green');
  log('='.repeat(50) + '\n', 'green');
}

main().catch((error) => {
  log('\n❌ Fatal error:', 'red');
  log(error.message, 'red');
  process.exit(1);
});

