export default function Plotted() {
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
        Our Project<br></br>Plotted Development Projects
      </h1>
    </div>

    <div className="bg-white rounded-2xl shadow-[0_2px_14px_rgba(0,0,0,0.10)] p-4 md:p-6 max-w-7xl mx-auto my-8 flex flex-col">
      {/* Images Row */}
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Main Image */}
        <img
          src="../plotted1.png" 
          alt="Egmore Building"
          className="rounded-xl flex-1"
        />
       
      </div>
      {/* Details */}
      <div className="mt-4 flex flex-col md:flex-row md:justify-between md:items-center">
        {/* Left: Title & Features */}
        <div>
          <div className="font-bold text-lg md:text-xl mb-2">Muttukadu ECR</div>
          <div className="flex flex-wrap gap-4 text-gray-700 text-[15px] font-medium items-center">
            <span className="flex items-center gap-1">
              945-1246 Sq.ft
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
          src="../plotted2.png" 
          alt="Egmore Building"
          className="rounded-xl flex-1"
        />
       
      </div>
      {/* Details */}
      <div className="mt-4 flex flex-col md:flex-row md:justify-between md:items-center">
        {/* Left: Title & Features */}
        <div>
          <div className="font-bold text-lg md:text-xl mb-2">Thiruvottiyur</div>
          <div className="flex flex-wrap gap-4 text-gray-700 text-[15px] font-medium items-center">
            <span className="flex items-center gap-1">
              666-1246 Sq.ft
            </span>
          </div>
         </div>
        {/* Right: Status Pill */}
        <div className="flex items-center mt-4 md:mt-0">
          <span className="inline-flex items-center bg-gray-100 px-3 py-2 rounded-full text-gray-800 font-medium shadow-sm">
            <span className="w-3 h-3 bg-green-600 rounded-full mr-2"></span>
            Ready to Construct
          </span>
        </div>
      </div>
    </div>

    <div className="bg-white rounded-2xl shadow-[0_2px_14px_rgba(0,0,0,0.10)] p-4 md:p-6 max-w-7xl mx-auto my-8 flex flex-col">
      {/* Images Row */}
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Main Image */}
        <img
          src="../plotted3.png" 
          alt="Egmore Building"
          className="rounded-xl flex-1"
        />
       
      </div>
      {/* Details */}
      <div className="mt-4 flex flex-col md:flex-row md:justify-between md:items-center">
        {/* Left: Title & Features */}
        <div>
          <div className="font-bold text-lg md:text-xl mb-2">Valapuram</div>
          <div className="flex flex-wrap gap-4 text-gray-700 text-[15px] font-medium items-center">
            <span className="flex items-center gap-1">
              626-3046 Sq.ft
            </span>
          </div>
         </div>
        {/* Right: Status Pill */}
        <div className="flex items-center mt-4 md:mt-0">
          <span className="inline-flex items-center bg-gray-100 px-3 py-2 rounded-full text-gray-800 font-medium shadow-sm">
            <span className="w-3 h-3 bg-green-600 rounded-full mr-2"></span>
            Completed
          </span>
        </div>
      </div>
    </div>

   </>
  );
}
