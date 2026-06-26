import { assets } from "../src/assets/assets";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-20">
      <div className="container px-4 2xl:px-20 mx-auto py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-5">
          
          {/* Left Section */}
          <div className="flex flex-col md:flex-row items-center gap-4">
            <img
              src={assets.logo}
              alt="Logo"
              className="h-10"
            />

            <div className="hidden md:block w-px h-6 bg-gray-300"></div>

            <p className="text-sm text-gray-500 text-center md:text-left">
              © 2026 ShivamStack.dev | All Rights Reserved.
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-300 hover:border-blue-500 hover:bg-blue-50 transition-all duration-300"
            >
              <img
                src={assets.facebook_icon}
                alt="Facebook"
                className="w-4 h-4"
              />
            </a>

            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-300 hover:border-sky-500 hover:bg-sky-50 transition-all duration-300"
            >
              <img
                src={assets.twitter_icon}
                alt="Twitter"
                className="w-4 h-4"
              />
            </a>

            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-300 hover:border-pink-500 hover:bg-pink-50 transition-all duration-300"
            >
              <img
                src={assets.instagram_icon}
                alt="Instagram"
                className="w-4 h-4"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;