export default function Career() {

   const jobs = [
    { title: "Admin", location: "Chennai" },
    { title: "Digital & Marketing", location: "Chennai" },
    { title: "Civil Engineer", location: "Chennai" },
    { title: "Quality Surveyor", location: "Chennai" },
    { title: "Humar Resources", location: "Chennai" },
    { title: "Other", location: "Chennai" },
  ];

  return (
   <>
   <div className="w-full h-[420px] md:h-[460px] relative flex items-center justify-center">
      {/* Background Image */}
      <img
        src="career-bg.png" 
        alt="Modern City Buildings"
        className="w-full h-full object-cover absolute inset-0"
      />
      {/* Blue Overlay */}
      <div className="absolute inset-0 bg-[rgba(1,123,198,0.6)] w-full h-full"></div>
      {/* Centered Title */}
      <h1 className="relative z-10 text-white text-center text-5xl md:text-7xl font-extrabold font-serif">
        <span class="text-[#FFFB00] text-2xl">Success Path</span><br></br>Build Your Career <br></br> <small class="text-2xl">Your Future Begins Here!</small>
      </h1>
    </div>

    <section className="w-full max-w-5xl mx-auto px-4 py-10 text-center">
      {/* Main Heading */}
      <h1 className="text-4xl md:text-6xl font-light mb-2 leading-tight">
        Create Your Destiny with
      </h1>
      <h2 className="text-5xl md:text-7xl font-extrabold mb-5">
        Magizh Builders
      </h2>
      {/* Subtitle */}
      <p className="text-xl md:text-2xl mt-4 mb-10">
        Join us to Craft exceptional homes and create lasting impression.
        Explore current openings & grow with us today.
      </p>
      {/* HR Title and Name */}
      <div className="mt-16">
        <div className="text-4xl md:text-5xl font-normal mb-6">HR</div>
        <div className="text-4xl md:text-5xl font-normal">Vasanth Kumar</div>
      </div>
    </section>

    <section className="w-full max-w-6xl mx-auto py-8 px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
      {jobs.map((job) => (
        <div
          key={job.title}
          className="bg-white rounded-2xl shadow-md p-8 flex flex-col items-center transition hover:shadow-xl"
        >
          {/* Avatar Icon */}
          <svg className="w-24 h-24 text-black mb-6" fill="currentColor" viewBox="0 0 24 24">
            <circle cx="12" cy="8" r="6" />
            <path d="M12 14c-5 0-8 2.5-8 5.5V21h16v-1.5C20 16.5 17 14 12 14z" />
          </svg>
          {/* Job Title */}
          <div className="text-3xl font-extrabold mb-2 text-center">{job.title}</div>
          {/* Location */}
          <div className="text-2xl font-extrabold mb-6 text-center">{job.location}</div>
          {/* Apply Now button */}
          <button className="bg-blue-800 text-white text-2xl font-bold px-12 py-2 rounded-xl hover:bg-blue-900 transition">
            Apply Now
          </button>
        </div>
      ))}
    </section>

       <section className="w-full max-w-7xl mx-auto py-10 px-2 flex flex-col md:flex-row gap-8 items-center pb-20">
      {/* Left: Grid of 4 images */}
      <div className="flex flex-col gap-4 md:w-2/3">
        <div className="flex gap-4">
          <img
            src="event1.png" // place your images as public/media1.jpg etc
            alt="Event photo"
            className="rounded-xl object-cover w-1/2 pb-20"
          />
          <img
            src="event2.png"
            alt="Event photo"
            className="rounded-xl object-cover w-1/2 pt-20"
          />
        </div>

      </div>
      {/* Right: Heading and description */}
      <div className="flex flex-col justify-center items-start md:w-1/3 px-4 md:px-8">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-black text-center md:text-left">
          Make your Dreams <br /> Fulfill
        </h2>
        <p className="text-lg md:text-xl text-black mt-2">
          Celebrating milestones, sharing moments.<br />
          Explore the media stories that highlight our journey of excellence.
        </p>
      </div>
    </section>

   </>
  );
}
