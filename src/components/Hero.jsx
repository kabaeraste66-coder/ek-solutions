import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section
      id="home"
      className="bg-slate-900 min-h-screen flex items-center"
    >
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">

        {/* Texte */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-blue-500 font-semibold uppercase tracking-widest">
            Bienvenue chez EK Solutions
          </span>

          <h1 className="text-6xl font-bold text-white leading-tight mt-4">
            Nous créons des
            <span className="text-blue-500">
              {" "}sites web modernes
            </span>
            <br />
            pour développer votre activité.
          </h1>

          <p className="text-gray-300 mt-8 text-xl leading-9">
            EK Solutions accompagne les entreprises,
            startups et entrepreneurs dans leur transformation digitale
            grâce à des solutions web performantes,
            sécurisées et modernes.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <button className="bg-blue-600 hover:bg-blue-700 transition duration-300 px-8 py-4 rounded-xl font-semibold text-white shadow-lg hover:shadow-blue-500/50">
              Demander un devis
            </button>

            <button className="border border-white hover:bg-white hover:text-slate-900 transition duration-300 px-8 py-4 rounded-xl text-white">
              Voir nos projets
            </button>

          </div>

          {/* Statistiques */}
          <div className="flex gap-10 mt-14 text-white flex-wrap">

            <div>
              <h3 className="text-4xl font-bold text-blue-500">2+</h3>
              <p className="text-gray-400">Projets réalisés</p>
            </div>

            <div>
              <h3 className="text-4xl font-bold text-blue-500">100%</h3>
              <p className="text-gray-400">Responsive</p>
            </div>

            <div>
              <h3 className="text-4xl font-bold text-blue-500">24h</h3>
              <p className="text-gray-400">Support</p>
            </div>

          </div>
        </motion.div>

        {/* Image */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <img
            src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=700"
            alt="Développeur"
            className="rounded-3xl shadow-2xl hover:scale-105 transition duration-500"
          />
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;