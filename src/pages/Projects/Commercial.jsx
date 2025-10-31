export default function Commercial() {
  return (
    <>
    <div className="w-full h-[420px] md:h-[460px] relative flex items-center justify-center">
      {/* Background Image */}
      <img
        src="../projects-bg.png" 
        alt="Modern City Buildings"
        className="w-full h-full object-cover absolute inset-0"
      />
      {/* Blue Overlay */}
      <div className="absolute inset-0 bg-[rgba(1,123,198,0.6)] w-full h-full"></div>
      {/* Centered Title */}
      <h1 className="relative z-10 text-white text-center text-5xl md:text-7xl font-extrabold font-sansita">
        Our Project<br></br>Commercial Projects
      </h1>
    </div>

    <div className="bg-white rounded-2xl shadow-[0_2px_14px_rgba(0,0,0,0.10)] p-4 md:p-6 max-w-7xl mx-auto my-8 flex flex-col">
      {/* Images Row */}
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Main Image */}
        <img
          src="../commercial1.png" 
          alt="Egmore Building"
          className="rounded-xl flex-1"
        />
        {/* Side Image */}
        <img
          src="../commercial2.png" 
          alt="Side view"
          className="rounded-xl flex-1"
        />
      </div>
      {/* Details */}
      <div className="mt-4 flex flex-col md:flex-row md:justify-between md:items-center">
        {/* Left: Title & Features */}
        <div>
          <div className="font-bold text-lg md:text-xl mb-2">Perungudi</div>
          <div className="flex flex-wrap gap-4 text-gray-700 text-[15px] font-medium items-center">
            <span className="flex items-center gap-1">
              {/* Floors Icon */}
              <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect x="5" y="3" width="14" height="18" rx="2" strokeWidth="2" />
                <path d="M9 9h6" strokeWidth="2"/>
                <path d="M9 13h6" strokeWidth="2"/>
              </svg>
              Stilt +6 Floors
            </span>
            <span className="flex items-center gap-1">
              2,00,000 Sq.ft
            </span>
          </div>
         </div>
        {/* Right: Status Pill */}
        <div className="flex items-center mt-4 md:mt-0">
          <span className="inline-flex items-center bg-gray-100 px-3 py-2 rounded-full text-gray-800 font-medium shadow-sm">
            <span className="w-3 h-3 bg-green-600 rounded-full mr-2"></span>
            Ongoing
          </span>
        </div>
      </div>
    </div>

     <div className="bg-white rounded-2xl shadow-[0_2px_14px_rgba(0,0,0,0.10)] p-4 md:p-6 max-w-7xl mx-auto my-8 flex flex-col">
      {/* Images Row */}
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Main Image */}
        <img
          src="../commercial3.png" 
          alt="Egmore Building"
          className="rounded-xl flex-1"
        />
        {/* Side Image */}
        <img
          src="../commercial4.png" 
          alt="Side view"
          className="rounded-xl flex-1"
        />
      </div>
      {/* Details */}
      <div className="mt-4 flex flex-col md:flex-row md:justify-between md:items-center">
        {/* Left: Title & Features */}
        <div>
          <div className="font-bold text-lg md:text-xl mb-2">Aadambakkam</div>
          <div className="flex flex-wrap gap-4 text-gray-700 text-[15px] font-medium items-center">
            <span className="flex items-center gap-1">
              {/* Floors Icon */}
              <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect x="5" y="3" width="14" height="18" rx="2" strokeWidth="2" />
                <path d="M9 9h6" strokeWidth="2"/>
                <path d="M9 13h6" strokeWidth="2"/>
              </svg>
              Stilt +10 Floors
            </span>
            <span className="flex items-center gap-1">
              1,40,000 Sq.ft
            </span>
          </div>
         </div>
        {/* Right: Status Pill */}
        <div className="flex items-center mt-4 md:mt-0">
          <span className="inline-flex items-center bg-gray-100 px-3 py-2 rounded-full text-gray-800 font-medium shadow-sm">
            <span className="w-3 h-3 bg-green-600 rounded-full mr-2"></span>
            New Launch
          </span>
        </div>
      </div>
    </div>

     <div className="bg-white rounded-2xl shadow-[0_2px_14px_rgba(0,0,0,0.10)] p-4 md:p-6 max-w-7xl mx-auto my-8 flex flex-col">
      {/* Images Row */}
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Main Image */}
        <img
          src="../commercial5.png" 
          alt="Egmore Building"
          className="rounded-xl flex-1"
        />
        {/* Side Image */}
        <img
          src="../commercial6.png" 
          alt="Side view"
          className="rounded-xl flex-1"
        />
      </div>
      {/* Details */}
      <div className="mt-4 flex flex-col md:flex-row md:justify-between md:items-center">
        {/* Left: Title & Features */}
        <div>
          <div className="font-bold text-lg md:text-xl mb-2">Aadambakkam</div>
          <div className="flex flex-wrap gap-4 text-gray-700 text-[15px] font-medium items-center">
            <span className="flex items-center gap-1">
              {/* Floors Icon */}
              <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect x="5" y="3" width="14" height="18" rx="2" strokeWidth="2" />
                <path d="M9 9h6" strokeWidth="2"/>
                <path d="M9 13h6" strokeWidth="2"/>
              </svg>
              Stilt +10 Floors
            </span>
            <span className="flex items-center gap-1">
              1,40,000 Sq.ft
            </span>
          </div>
         </div>
        {/* Right: Status Pill */}
        <div className="flex items-center mt-4 md:mt-0">
          <span className="inline-flex items-center bg-gray-100 px-3 py-2 rounded-full text-gray-800 font-medium shadow-sm">
            <span className="w-3 h-3 bg-green-600 rounded-full mr-2"></span>
           Ongoing
          </span>
        </div>
      </div>
    </div>

    </>
  );
}
