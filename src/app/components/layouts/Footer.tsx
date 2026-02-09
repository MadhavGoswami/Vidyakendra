import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-black text-white w-full">
      <div
        className="
          max-w-7xl mx-auto
          px-6 py-10
          flex flex-col gap-10
          md:flex-row md:justify-between md:items-start
        "
      >
        {/* Logo Section */}
        <div className="flex justify-center md:justify-start">
          <Image
            src="/VK-LOGO.png"
            width={300}
            height={80}
            alt="Logo"
            className="object-contain"
          />
        </div>

        {/* Company Links */}
        <div className="flex flex-col gap-4 text-center md:text-left">
          <h3 className="font-semibold text-lg">My Company</h3>
          <ul className="flex flex-col gap-2">
            <li>Home</li>
            <li>Courses</li>
            <li>About Us</li>
            <li>Video Lectures</li>
            <li>Fee Structure</li>
            <li>Contact Us</li>
          </ul>
        </div>

        {/* Social / Contact */}
        <div className="flex flex-col gap-4 text-center md:text-left">
          <h3 className="font-semibold text-lg">Contact Us</h3>
          <ul className="flex flex-col gap-2">
            <li>Instagram</li>
            <li>YouTube</li>
            <li>LinkedIn</li>
            <li>Twitter</li>
            <li>Mail</li>
          </ul>
        </div>
      </div>
      <div className="w-full h-20 border-t border-gray-700 flex flex-col gap-2 justify-center items-center">
        <div>
        Rights reserved
        </div>
        <div>
        Powered By Vidya Kendra
        </div>

      </div>
    </footer>
  );
}
