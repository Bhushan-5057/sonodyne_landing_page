/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "sonodyneimage.s3.ap-south-1.amazonaws.com"
      },
      {
        protocol: "https",
        hostname: "sonodyneimage.s3.ap-south-11.amazonaws.com"
      },
      {
        protocol: "https",
        hostname: "www.sonodyne.com"
      }
    ]
  }
};

export default nextConfig;
