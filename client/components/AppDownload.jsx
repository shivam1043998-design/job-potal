import { assets } from "../src/assets/assets";

const AppDownload = () => {
  return (
    <div className="container px-4 2xl:px-20 mx-auto mt-20 mb-32">
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-50 via-white to-blue-50 border border-slate-200 rounded-3xl shadow-lg px-8 py-10 lg:px-14 lg:py-14 flex flex-col lg:flex-row items-center justify-between gap-8">
        
        {/* Content */}
        <div className="max-w-lg z-10 text-center lg:text-left">
          <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 leading-tight mb-4">
            Download Our Mobile App For a Better Experience
          </h1>

          <p className="text-slate-600 text-base mb-6">
            Apply for jobs, track applications, and get instant updates
            directly from your smartphone.
          </p>

          <div className="flex flex-wrap justify-center lg:justify-start gap-4">
            <a href="#">
              <img
                src={assets.play_store}
                alt="Google Play"
                className="h-12 hover:scale-105 transition-all duration-300"
              />
            </a>

            <a href="#">
              <img
                src={assets.app_store}
                alt="App Store"
                className="h-12 hover:scale-105 transition-all duration-300"
              />
            </a>
          </div>
        </div>

        {/* App Image */}
        <div className="relative z-10">
          <img
            src={assets.app_main_img}
            alt="Mobile App"
            className="w-64 lg:w-80 drop-shadow-xl"
          />
        </div>

        {/* Decorative Blur Effects */}
        <div className="absolute -top-20 -right-20 w-56 h-56 bg-blue-200/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 w-56 h-56 bg-cyan-200/20 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default AppDownload;