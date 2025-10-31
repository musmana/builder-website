import StatsSection from "../components/StatsSection"; 

export default function Home() {
  return (
    <>
    <section className="min-h-[85vh] flex flex-col md:flex-row items-center justify-center bg-gradient-to-br from-[#2998d0] to-[#e6f2fa] p-6 md:p-16 shadow mt-4 mx-2 md:mx-10">
      {/* Left: House Image */}
      <div className="w-full md:w-1/2 flex justify-center items-center">
        <img
          src="hero-house.png" 
          alt="Modern House"
          className="rounded-lg drop-shadow-md"
        />
      </div>
      {/* Right: Centered Text Content */}
      <div className="w-full md:w-1/2 flex flex-col justify-center items-center min-h-[350px] md:min-h-[400px]">
        {/* Logo + Title */}
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-4 mb-2">
            <img src="logo.png" alt="Logo" className="w-12 h-12 rounded-full bg-white p-1 shadow" />
            <span className="text-[40px] font-extrabold text-black tracking-wide font-sansita">MAGIZH BUILDERS</span>
          </div>
          {/* Location */}
          <div className="my-1 text-xl text-[#bf555c] tracking-[1.1em] font-semibold">C H E N N A I</div>
        </div>
        {/* BHK & Address */}
        <div className="mt-6 text-2xl text-center">
          <span className="font-bold">2BHK</span> Lifestyle House
        </div>
        <div className="text-xl text-black mb-6 mt-1 text-center">@Kodambakkam,Chennai</div>
        {/* Button */}
        <button className="bg-black text-white rounded-lg py-3 px-7 text-lg font-semibold hover:bg-gray-800 shadow">
          Read more
        </button>
      </div>
    </section>
    <StatsSection />

     <section className="w-full flex flex-col items-center bg-white pb-20">
      {/* Heading */}
      <h2 className="font-sansita text-[40px] text-black font-extrabold text-center mb-8 tracking-wide">
        BUILDERS PROMOTERS
      </h2>
      {/* Paragraph */}
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        <p className="text-xl text-center mb-2">
          Welcome to <span className="font-bold">MAGIZH Builders</span>, a premium builders in Chennai for luxury apartments, Homes and other buildings.
        </p>
        <p className="text-xl text-center mb-2">
          We are also known for our Professional approach to construction and services.
        </p>
        <p className="text-xl text-center mb-2">
          As one of the most Reputed builders in Chennai. We pride ourselves on delivering Quality homes to our customers at a great value.
          We have developed a name in the market as quality builders, Which We aim to uphold further with each home we build.
          We are also Chennai’s Leading flat Promoters.
        </p>
        <p className="text-xl text-center mb-8">
          Browse our Completed project to understand our superior service and quality.
          Then Pick a beautiful home from our current and upcoming Projects section.
        </p>
      </div>
      {/* Button */}
      <button className="bg-primary text-white text-xl font-bold rounded-xl px-8 py-3 shadow-lg hover:bg-[#063346] transition">
        Read More
      </button>
    </section>

 <section className="w-full flex flex-col items-center px-2 py-25 bg-white">
      {/* Section Title */}
      <h2 className="font-sansita text-[40px] text-black font-extrabold text-center mb-8 tracking-wide">
        ONGOING PROJECTS
      </h2>
      {/* Main Content Row */}
      <div className="w-full flex flex-col md:flex-row justify-center items-stretch gap-0 md:gap-0 max-w-7xl mx-auto">
        {/* Left: Image */}
        <div className="flex-1 min-w-[320px] max-w-xl flex items-stretch">
          <img
            src="ongoing-project.png" 
            alt="Ongoing Project"
            className="object-cover w-full h-full"
            style={{borderTopRightRadius: "0px", borderBottomRightRadius: "0px"}}
          />
        </div>
        {/* Right: Green Info Box */}
        <div className="flex-1 bg-[#045942] text-white py-10 px-6 md:px-12 flex flex-col justify-center min-h-[400px]">
          <h3 className="text-3xl md:text-4xl font-extrabold mb-2">SAI Hardik</h3>
          <h4 className="text-2xl md:text-3xl font-extrabold mb-4 text-yellow-400">
            East Tambaram
          </h4>
          <ul className="list-disc ml-5 space-y-2 text-xl font-bold">
            <li>19 Apartment</li>
            <li>99 L* Onwards</li>
            <li>1195-1467 SQ.FT</li>
            <li>S+5 Floors</li>
            <li>2 &amp; 3 BHK</li>
          </ul>
        </div>
      </div>
    </section>

  <section className="w-full flex flex-col items-center pb-16 px-5 pt-20 bg-white">
      {/* Section Title */}
      <h2 className="font-sansita text-[40px] text-black font-extrabold text-center mb-8">
        Testimonials
      </h2>
      {/* Black Testimonial Card */}
      <div className="w-full max-w-7xl mx-auto bg-black rounded-2xl flex flex-col md:flex-row overflow-hidden shadow-2xl">
        {/* Left: Family Image, with Youtube button overlay if needed */}
        <div className="flex-2 flex items-center justify-center bg-black relative m-10">
          <img
            src="testimonial-family.png"  
            alt="Happy customers | Magizh Builders"
            className="w-full h-full"
          />
    
        </div>
        {/* Right: Testimonial Text */}
        <div className="flex-1 flex flex-col justify-center p-8 text-white min-h-[340px]">
          <div className="text-2xl md:text-3xl font-bold mb-3">
            Mr.K.Balakrishnan
          </div>
          <div className="text-lg md:text-xl font-semibold">
            Magizh Builders of Champions <br />
            Sholinganallur,Chennai
          </div>
        </div>
      </div>
    </section>
     </>
  );
}
