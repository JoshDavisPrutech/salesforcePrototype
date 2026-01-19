import { cpSync, existsSync, mkdirSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const projectRoot = join(__dirname, '..')

const sldsPath = join(projectRoot, 'node_modules', '@salesforce-ux', 'design-system', 'assets')
const publicAssetsPath = join(projectRoot, 'public', 'assets')

if (!existsSync(sldsPath)) {
  console.error('SLDS not found. Please run npm install first.')
  process.exit(1)
}

// Create public/assets directory if it doesn't exist
if (!existsSync(publicAssetsPath)) {
  mkdirSync(publicAssetsPath, { recursive: true })
}

// Copy SLDS assets
console.log('Copying SLDS assets to public/assets...')
cpSync(sldsPath, publicAssetsPath, { recursive: true })
console.log('SLDS assets copied successfully!')
