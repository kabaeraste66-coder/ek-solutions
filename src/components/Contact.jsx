import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaPaperPlane } from "react-icons/fa";

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <span className="text-blue-500 font-semibold uppercase tracking-widest">
            Contact
          </span>

          <h2 className="text-5xl font-bold text-white mt-4">
            Parlons de votre projet
          </h2>

          <p className="text-gray-400 mt-6 max-w-3xl mx-auto">
            Vous avez un projet de site web, d'application ou de logiciel ?
            Contactez EK Solutions et obtenez un devis rapidement.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">

          {/* Informations */}
          <div>

            <div className="flex items-center gap-5 mb-8">
              <div className="bg-blue-600 p-4 rounded-xl">
                <FaEnvelope className="text-white text-xl" />
              </div>

              <div>
                <h3 className="text-white font-bold text-xl">Email</h3>
                <p className="text-gray-400">
                  erastekaba81@gmail.com
                </p>
              </div>
            </div>

            <div className="flex items-center gap-5 mb-8">
              <div className="bg-blue-600 p-4 rounded-xl">
                <FaPhoneAlt className="text-white text-xl" />
              </div>

              <div>
                <h3 className="text-white font-bold text-xl">Téléphone</h3>
                <p className="text-gray-400">
                  +229 01 54 80 44 69
                </p>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <div className="bg-blue-600 p-4 rounded-xl">
                <FaMapMarkerAlt className="text-white text-xl" />
              </div>

              <div>
                <h3 className="text-white font-bold text-xl">Localisation</h3>
                <p className="text-gray-400">
                  Abomey-Calavi, Bénin
                </p>
              </div>
            </div>

          </div>

          {/* Formulaire */}
          <form className="bg-white rounded-3xl p-10 shadow-xl">

            <div className="mb-6">
              <label className="block mb-2 font-semibold">
                Nom complet
              </label>

              <input
                type="text"
                placeholder="Votre nom"
                className="w-full border rounded-xl p-4 outline-none focus:border-blue-600"
              />
            </div>

            <div className="mb-6">
              <label className="block mb-2 font-semibold">
                Email
              </label>

              <input
                type="email"
                placeholder="Votre adresse email"
                className="w-full border rounded-xl p-4 outline-none focus:border-blue-600"
              />
            </div>

            <div className="mb-6">
              <label className="block mb-2 font-semibold">
                Sujet
              </label>

              <input
                type="text"
                placeholder="Objet du message"
                className="w-full border rounded-xl p-4 outline-none focus:border-blue-600"
              />
            </div>

            <div className="mb-8">
              <label className="block mb-2 font-semibold">
                Message
              </label>

              <textarea
                rows="6"
                placeholder="Décrivez votre projet..."
                className="w-full border rounded-xl p-4 outline-none focus:border-blue-600"
              ></textarea>
            </div>

            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold flex items-center gap-3"
            >
              <FaPaperPlane />
              Envoyer le message
            </button>

          </form>

        </div>

      </div>
    </section>
  );
};

export default Contact;