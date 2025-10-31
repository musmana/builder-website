import { Link } from "react-router-dom";

function Projects() {
  return (
    <>
      <div className="w-full h-[420px] md:h-[460px] relative flex items-center justify-center">
      {/* Background Image */}
      <img
        src="projects-bg.png" 
        alt="Modern City Buildings"
        className="w-full h-full object-cover absolute inset-0"
      />
      {/* Blue Overlay */}
      <div className="absolute inset-0 bg-[rgba(1,123,198,0.6)] w-full h-full"></div>
      {/* Centered Title */}
      <h1 className="relative z-10 text-white text-center text-5xl md:text-7xl font-extrabold font-sansita">
        Our Project
      </h1>
    </div>

    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-10 justify-center">
          {/* Residential */}
          <div className="text-center">
              <Link
              to="/projects/residential"
              className="block mt-5 font-sansita text-2xl font-semibold text-gray-900 hover:text-blue-700 transition-colors"
            >
            <img
              src="project1.png"
              alt="Residential Projects"
              className="w-full h-[500px] mb-10 object-cover rounded-lg shadow-lg hover:scale-105 transition-transform duration-500"
            />
          
              Residential
            </Link>
          </div>

          {/* Commercial */}
          <div className="text-center">
            <Link
              to="/projects/commercial"
              className="block mt-5 font-sansita text-2xl font-semibold text-gray-900 hover:text-blue-700 transition-colors"
            >
            <img
              src="project2.png"
              alt="Commercial Projects"
              className="w-full h-[500px] mb-10 object-cover rounded-lg shadow-lg hover:scale-105 transition-transform duration-500"
            />
            
              Commercial
            </Link>
          </div>
        </div>
      </div>
    </section>

      <section className="py-16 pt-0 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-10 justify-center">
          {/* Luxury */}
          <div className="text-center">
              <Link
              to="/projects/luxury"
              className="block mt-5 font-sansita text-2xl font-semibold text-gray-900 hover:text-blue-700 transition-colors"
            >
            <img
              src="project3.png"
              alt="Luxury Projects"
              className="w-full h-[500px] mb-10 object-cover rounded-lg shadow-lg hover:scale-105 transition-transform duration-500"
            />
          
              Luxury
            </Link>
          </div>

          {/* Plotted Development */}
          <div className="text-center">
            <Link
              to="/projects/plotted"
              className="block mt-5 font-sansita text-2xl font-semibold text-gray-900 hover:text-blue-700 transition-colors"
            >
            <img
              src="project4.png"
              alt="Plotted Projects"
              className="w-full h-[500px] mb-10 object-cover rounded-lg shadow-lg hover:scale-105 transition-transform duration-500"
            />
            
              Plotted Development
            </Link>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}

export default Projects;
