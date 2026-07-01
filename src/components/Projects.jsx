const Projects = () => {
  const projects = [
    {
      title: "Application de Gestion de Stock",
      image: "/gestion-stock.png",
      description:
        "Application web développée pour gérer les stocks, les ventes, les achats et les fournisseurs.",
      technologies: "React • Node.js • MySQL",
    },
    {
      title: "Site Web Professionnel",
      image: "/site-vitrine.png",
      description:
        "Site web moderne et responsive conçu pour présenter une entreprise et ses services.",
      technologies: "React • Tailwind CSS",
    },
    {
      title: "Votre prochain projet",
      image: "/coming-soon.jpg",
      description:
        "Pourquoi pas votre entreprise ? Contactez-moi pour créer votre prochaine solution digitale.",
      technologies: "Sur mesure",
    },
  ];

  return (
    <section id="projects" className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <span className="text-blue-400 font-semibold uppercase tracking-widest">
            Portfolio
          </span>

          <h2 className="text-5xl font-bold text-white mt-4">
            Mes Réalisations
          </h2>

          <p className="text-gray-400 mt-6 max-w-3xl mx-auto">
            Quelques projets réalisés démontrant mes compétences en
            développement web et en création de solutions numériques.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">

          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl overflow-hidden shadow-xl hover:-translate-y-3 transition duration-500"
            >
              <img
                src={project.image}
                alt={project.title}
                className="h-56 w-full object-cover"
              />

              <div className="p-8">

                <h3 className="text-2xl font-bold mb-4">
                  {project.title}
                </h3>

                <p className="text-gray-600 leading-8 mb-6">
                  {project.description}
                </p>

                <span className="text-blue-600 font-semibold">
                  {project.technologies}
                </span>

                <div className="mt-8">
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl">
                    Voir le projet
                  </button>
                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Projects;