import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import { COMPANY } from './src/config/site.js'

// Fills %COMPANY_…% tokens in the static HTML pages from src/config/site.js,
// so the business details shown to payment-gateway reviewers live in one place.
function companyDetailsInHtml() {
  const escape = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
  const tokens = {
    COMPANY_LEGAL_NAME: COMPANY.legalName,
    COMPANY_BRAND: COMPANY.brandName,
    COMPANY_ADDRESS: COMPANY.address,
    COMPANY_EMAIL: COMPANY.email,
    COMPANY_PHONE: COMPANY.phoneDisplay,
    COMPANY_PHONE_LINK: COMPANY.phone,
  }
  return {
    name: 'company-details-in-html',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) => html.replace(/%(COMPANY_[A-Z_]+)%/g, (m, key) => (key in tokens ? escape(tokens[key]) : m)),
    },
  }
}

// Static "Google Certified Career Programs" pages built alongside the React app
const PROGRAM_PAGES = [
  'generative-ai',
  'cloud-computing-foundations',
  'cloud-engineering',
  'data-analytics',
  'cyber-security',
]

const programInputs = Object.fromEntries(
  PROGRAM_PAGES.map((slug) => [`programs-${slug}`, resolve(__dirname, `google-certified-career-programs/${slug}/index.html`)])
)

// Dev/preview servers otherwise fall back to the React app for "/google-certified-career-programs"
// without a trailing slash; production hosts serve the folder's index.html (see public/_redirects, vercel.json).
function programsTrailingSlash() {
  const redirect = (req, res, next) => {
    const [pathname, query] = req.url.split('?')
    if (/^\/google-certified-career-programs(\/[a-z-]+)?$/.test(pathname)) {
      res.statusCode = 301
      res.setHeader('Location', `${pathname}/${query ? `?${query}` : ''}`)
      res.end()
      return
    }
    next()
  }
  return {
    name: 'programs-trailing-slash',
    configureServer(server) {
      server.middlewares.use(redirect)
    },
    configurePreviewServer(server) {
      server.middlewares.use(redirect)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), programsTrailingSlash(), companyDetailsInHtml()],
  server: {
    host: true,
    port: 5173,
    open: false,
    watch: {
      ignored: ['**/public/videos/**', '**/node_modules/**', '**/dist/**']
    }
  },
  build: {
    target: 'es2020',
    // Hashed build output lives in /static so it can be cached forever without
    // colliding with the un-hashed images already served from public/assets
    assetsDir: 'static',
    sourcemap: false,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        programs: resolve(__dirname, 'google-certified-career-programs/index.html'),
        ...programInputs,
      },
      output: {
        // Long-lived vendor chunks that don't change when page code changes
        manualChunks: {
          react: ['react', 'react-dom'],
          i18n: ['i18next', 'react-i18next'],
        },
      },
    },
  },
})
