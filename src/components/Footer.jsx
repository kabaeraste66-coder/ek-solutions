import {
  FaFacebook,
  FaLinkedin,
  FaGithub,
  FaWhatsapp,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#081122] text-white pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Logo */}
          <div>
            <h2 className="text-3xl font-bold text-blue-500 mb-5">
              EK Solutions
            </h2>

            <p className="text-gray-400 leading-8">
              Nous concevons des sites web modernes,
              des applications web et des logiciels
              de gestion pour accompagner les entreprises
              dans leur transformation digitale.
            </p>

            <div className="flex gap-4 mt-8">

              <a
                href="#"
                className="bg-blue-600 p-3 rounded-full hover:bg-blue-700 transition"
              >
                <FaFacebook />
              </a>

              <a
                href="#"
                className="bg-blue-600 p-3 rounded-full hover:bg-blue-700 transition"
              >
                <FaLinkedin />
              </a>

              <a
                href="#"
                className="bg-blue-600 p-3 rounded-full hover:bg-blue-700 transition"
              >
                <FaGithub />
              </a>

              <a
                href="#"
                className="bg-green-600 p-3 rounded-full hover:bg-green-700 transition"
              >
                <FaWhatsapp />
              </a>

            </div>

          </div>

          {/* Navigation */}
          <div>

            <h3 className="text-xl font-bold mb-6">
              Navigation
            </h3>

            <ul className="space-y-4 text-gray-400">

              <li>
                <a href="#home" className="hover:text-blue-500">
                  Accueil
                </a>
              </li>

              <li>
                <a href="#about" className="hover:text-blue-500">
                  À propos
                </a>
              </li>

              <li>
                <a href="#services" className="hover:text-blue-500">
                  Services
                </a>
              </li>

              <li>
                <a href="#projects" className="hover:text-blue-500">
                  Réalisations
                </a>
              </li>

              <li>
                <a href="#contact" className="hover:text-blue-500">
                  Contact
                </a>
              </li>

            </ul>

          </div>

          {/* Services */}
          <div>

            <h3 className="text-xl font-bold mb-6">
              Services
            </h3>

            <ul className="space-y-4 text-gray-400">

              <li>Création de sites web</li>

              <li>Applications Web</li>

              <li>Logiciels de gestion</li>

              <li>Maintenance informatique</li>

              <li>Support technique</li>

            </ul>

          </div>

          {/* Contact */}
          <div>

            <h3 className="text-xl font-bold mb-6">
              Contact
            </h3>

            <div className="space-y-5 text-gray-400">

              <div className="flex gap-3">
                <FaEnvelope className="text-blue-500 mt-1" />
                <span>erastekaba81@gmail.com</span>
              </div>

              <div className="flex gap-3">
                <FaPhoneAlt className="text-blue-500 mt-1" />
                <span>+229 01 54 80 44 69</span>
              </div>

              <div className="flex gap-3">
                <FaMapMarkerAlt className="text-blue-500 mt-1" />
                <span>Abomey-Calavi, Bénin</span>
              </div>

            </div>

          </div>

        </div>

        <hr className="border-gray-700 my-12" />

        <div className="flex flex-col md:flex-row justify-between items-center text-gray-500">

          <p>
            © 2026 EK Solutions. Tous droits réservés.
          </p>

          <p className="mt-4 md:mt-0">
            Développé avec ❤️ par Eraste Kaba
          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;