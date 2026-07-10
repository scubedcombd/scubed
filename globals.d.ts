// Ambient declarations for side-effect style imports that tsc cannot resolve
// under moduleResolution "bundler". Next.js handles these at build time; these
// declarations only satisfy the type checker. CSS modules (*.module.css) keep
// their more specific Next-provided typing because it is the longer match.
declare module '*.css'
declare module '*.scss'
declare module '@payloadcms/next/css'
