const About = () => {
  return (
    <section id="about" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">

        {/* Photo */}
        <div className="flex justify-center">

          <div className="bg-white p-3 rounded-3xl shadow-2xl">

            <img
              src="/profile.jpg"
              alt="Eraste Kaba"
              className="w-[430px] rounded-2xl hover:scale-105 transition duration-500"
            />

          </div>

        </div>

        {/* Contenu */}
        <div>

          <span className="text-blue-600 font-semibold uppercase tracking-widest">
            À propos de moi
          </span>

          <h2 className="text-5xl font-bold text-slate-900 mt-4 mb-8 leading-tight">
            Développeur Full-Stack passionné par les solutions numériques
          </h2>

          <p className="text-gray-600 text-lg leading-9 mb-6">
            Je suis <strong>Eraste Kaba</strong>, fondateur de
            <strong> EK Solutions</strong> et développeur Full-Stack.

            J'accompagne les entreprises, startups et entrepreneurs
            dans la création de sites web professionnels,
            d'applications web modernes
            et de logiciels de gestion adaptés à leurs besoins.
          </p>

          <p className="text-gray-600 text-lg leading-9 mb-10">
            Mon objectif est de développer des solutions performantes,
            sécurisées et faciles à utiliser afin d'aider mes clients
            à accélérer leur transformation digitale.
          </p>

          {/* Statistiques */}

          <div className="grid grid-cols-2 gap-6 mb-10">

            <div className="bg-white rounded-2xl shadow-lg p-6 text-center hover:-translate-y-2 transition duration-300">

              <h3 className="text-4xl font-bold text-blue-600">
                2+
              </h3>

              <p className="text-gray-600 mt-2">
                Projets réalisés
              </p>

            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 text-center hover:-translate-y-2 transition duration-300">

              <h3 className="text-4xl font-bold text-blue-600">
                17/20
              </h3>

              <p className="text-gray-600 mt-2">
                Mémoire de Licence
              </p>

            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 text-center hover:-translate-y-2 transition duration-300">

              <h3 className="text-4xl font-bold text-blue-600">
                100%
              </h3>

              <p className="text-gray-600 mt-2">
                Responsive Design
              </p>

            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 text-center hover:-translate-y-2 transition duration-300">

              <h3 className="text-4xl font-bold text-blue-600">
                24h
              </h3>

              <p className="text-gray-600 mt-2">
                Support rapide
              </p>

            </div>

          </div>

          {/* Technologies */}

          <h3 className="text-2xl font-bold mb-5">
            Technologies maîtrisées
          </h3>

          <div className="flex flex-wrap gap-4 mb-10">

            {[
              "React",
              "Node.js",
              "Express.js",
              "JavaScript",
              "MySQL",
              "Tailwind CSS",
              "HTML5",
              "CSS3",
              "Git",
              "REST API",
            ].map((skill, index) => (

              <span
                key={index}
                className="bg-blue-100 text-blue-700 px-5 py-3 rounded-full font-semibold hover:bg-blue-600 hover:text-white transition duration-300"
              >
                {skill}
              </span>

            ))}

          </div>

          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-blue-500/40 transition duration-300">
            Télécharger mon CV
          </button>

        </div>

      </div>
    </section>
  );
};

export default About;