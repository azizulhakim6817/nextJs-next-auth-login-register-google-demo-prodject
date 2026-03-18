/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.ibb.co",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "i.ibb.co.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "www.hyqaz.in",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "www.poqegolazuwuqo.cc",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
