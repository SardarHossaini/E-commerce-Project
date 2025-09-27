const Head = () => {
  return (
    <>
      <section className="bg-white text-gray-700 py-3 border-b border-gray-200 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            {/* Left Section - Contact Info */}
            <div className="flex flex-wrap items-center gap-4 md:gap-6 text-sm mb-2 md:mb-0">
              <div className="flex items-center gap-2">
                <i className="fa fa-phone text-[#e94560] text-xs"></i>
                <label className="text-gray-600 hover:text-[#e94560] transition-colors cursor-pointer font-medium">
                  +93 774027496
                </label>
              </div>

              <div className="flex items-center gap-2">
                <i className="fa fa-envelope text-[#e94560] text-xs"></i>
                <label className="text-gray-600 hover:text-[#e94560] transition-colors cursor-pointer break-all font-medium">
                  sardarhossaini2022@gmail.com
                </label>
              </div>
            </div>

            {/* Right Section - Support & Language */}
            <div className="flex flex-wrap items-center gap-4 md:gap-6 text-sm">
              <label className="text-gray-600 hover:text-[#e94560] transition-colors cursor-pointer hidden sm:block font-medium">
                Theme FAQ
              </label>

              <label className="text-gray-600 hover:text-[#e94560] transition-colors cursor-pointer font-medium">
                Need Help
              </label>

              <div className="flex items-center gap-2">
                <span className="text-lg">🏁</span>
                <label className="text-gray-600 hover:text-[#e94560] transition-colors cursor-pointer font-medium">
                  EN
                </label>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-lg">🏳️</span>
                <label className="text-gray-600 hover:text-[#e94560] transition-colors cursor-pointer font-medium">
                  USD
                </label>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Head;
