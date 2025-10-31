import ProjectsGrid from "../components/ProjectGrids";

export default function About() {
  return (
    <>

    <section className="relative w-full h-[420px] md:h-[460px] overflow-hidden flex items-center">
      {/* Background image */}
      <img
        src="about-bg.png"
        alt="Modern building background"
        className="absolute inset-0 w-full h-full object-cover z-0"
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-20 z-10" />
      {/* Title text */}
      <div className="relative z-20 w-full flex flex-col justify-top items-end h-full px-10 md:px-24 pt-20">
        <h1 className="text-white font-bold text-center text-4xl md:text-6xl font-inter drop-shadow">
          Building With Love,
          Growing<br /> with Trust
        </h1>
      </div>
    </section>


    <section className="w-full max-w-6xl mx-auto pt-20 pb-16 px-2">
      {/* Heading */}
      <h1 className="text-3xl md:text-5xl font-extrabold mb-6">
        Raising Standard with Every Projects
      </h1>
      {/* Subtitle */}
      <p className="text-xl md:text-2xl mb-10">
        We build every project on decades of trust, raising the bar high not only in quality but also in how people experience home.
      </p>
      {/* Centered Image */}
      <div className="flex justify-center">
        <img 
          src="mission.png"  
          alt="Mission Vision Values"
          className="rounded-xl mx-auto max-w-lg w-full"
        />
      </div>
    </section>

       <section className="w-full max-w-5xl mx-auto px-4 py-10">
      {/* Mission */}
      <div className="mb-8">
        <h2 className="text-3xl font-extrabold mb-3">Mission</h2>
        <p className="text-lg mb-4">
          To consistently exceed the expectations of our investors, corporate clients, and consumers by delivering longer-lasting, higher-quality construction with a focus on transparency, improved specifications, timely delivery, and unwavering professionalism.
        </p>
        <hr className="border-t border-gray-300" />
      </div>
      {/* Vision */}
      <div className="mb-8">
        <h2 className="text-3xl font-extrabold mb-3">Vision</h2>
        <p className="text-lg mb-4">
          To be a leading real estate developer, setting new benchmarks for top-notch projects and concepts across all markets, propelling the development of contemporary India, while creating outstanding value to our investors and clients.
        </p>
        <hr className="border-t border-gray-300" />
      </div>
      {/* Values */}
      <div className="mb-8">
        <h2 className="text-3xl font-extrabold mb-3">Values</h2>
        <p className="text-lg mb-4">
          We build residential masterpieces with the same love and detail we would devote to our own homes, emphasizing quality, standardization & attention to detail. Grounded in sound cultural values from the very beginning, we make sure each project is a reflection of the integrity that defines us.
        </p>
        <hr className="border-t border-gray-300" />
      </div>
      {/* Passion */}
      <div>
        <h2 className="text-3xl font-extrabold mb-3">Passion</h2>
        <p className="text-lg">
          We pour our heart and soul in constructing homes that our customers will love forever. Supported by state-of-the-art research, the most advanced technologies, and flawless materials, we strive to provide homes that inspire warmth, comfort, and enduring luxury.
        </p>
        <hr className="border-t border-gray-300 mt-6" />
      </div>
    </section>

     <section className="flex flex-col items-center justify-center py-12 bg-white">
      <h2 className="text-4xl font-bold text-center mb-6 font-inter text-black">
        What We Bring To Life
      </h2>
      <p className="text-4xl text-black font-bold text-center font-inter leading-snug md:px-12">
        Magizh Builders is committed to providing its clients with a comprehensive portfolio for all their real-estate need.
      </p>
    </section>


    <ProjectsGrid />


     <section className="w-full flex justify-center items-center my-8">
      <div className="bg-[#0b1144] rounded-2xl py-8 px-4 md:px-16 flex flex-col md:flex-row justify-between items-center w-full max-w-7xl mx-4 md:mx-auto">
        <div className="flex flex-col md:flex-row justify-between w-full gap-18">
          <span className="text-white text-4xl font-bold font-inter"><span>22+</span> <span className="text-xl font-normal">Years of Experience</span></span>
          <span className="text-white text-4xl font-bold font-inter"><span>1000+</span> <span className="text-xl font-normal">Happy Families</span></span>
          <span className="text-white text-4xl font-bold font-inter"><span>1 Million +</span> <span className="text-xl font-normal">area developed</span></span>
          <span className="text-white text-4xl font-bold font-inter"><span>300+</span> <span className="text-xl font-normal">Projects Built</span></span>
        </div>
      </div>
    </section>

    </>
  );
}
