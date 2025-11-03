
// next.config.mjs

import path from 'path';
import { fileURLToPath } from 'url';

// This is the required setup to get '__dirname' in an .mjs file
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/** @type {import('next').NextConfig} */
const nextConfig = {
  // (Remove the 'experimental' block I gave you before)

  // --- Add this block instead ---
  // This tells Turbopack the root is THIS folder,
  // not the F:\Assign_web folder.
  turbopack: {
    root: __dirname,
  },
  // -------------------------------
};

export default nextConfig;