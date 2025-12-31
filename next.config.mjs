/** @type {import('next').NextConfig} */
const nextConfig = {
  // ❌ 'output: export' ko hata diya hai taaki Database aur AI sahi se chalein
  images: { 
    unoptimized: true 
  }
};

export default nextConfig;