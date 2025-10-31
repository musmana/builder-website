const ProjectsGrid = () => {
  const projects = [
    {
      name: 'Residential',
      image: 'portfolio-residential.png', 
      link: '/projects/residential',
    },
    {
      name: 'Plotted Land',
      image: 'portfolio-plotted.png',
      link: '/projects/plotted',
    },
    {
      name: 'IT Company',
      image: 'portfolio-it.png',
      link: '/projects/itcompany',
    },
    {
      name: 'Hospitality',
      image: 'portfolio-hospitality.png',
      link: '/projects/hospitality',
    },
  ];

  return (
    <section className="bg-[#1a1d22] py-12 px-4 md:px-10 ml-20 mr-20 rounded-xl flex justify-center items-center">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 w-full max-w-7xl mx-auto">
        {projects.map((project) => (
          <a
            key={project.name}
            href={project.link}
            className="bg-[#22252B] rounded-xl overflow-hidden flex flex-col items-center hover:shadow-xl transition-shadow duration-300"
          >
            <img
              src={project.image}
              alt={project.name}
              className="w-full h-full object-cover"
            />
            <div className="py-6 w-full flex justify-center items-center">
              <span className="text-white font-bold text-2xl font-inter">{project.name}</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default ProjectsGrid;