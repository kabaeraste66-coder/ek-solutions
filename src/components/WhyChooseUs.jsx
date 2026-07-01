import { FaBolt, FaShieldAlt, FaHeadset, FaCode } from "react-icons/fa";

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: <FaCode size={40} />,
      title: "Développement sur mesure",
      description:
        "Chaque projet est conçu selon les besoins de votre entreprise.",
    },
    {
      icon: <FaBolt size={40} />,
      title: "Performance",
      description:
        "Des sites rapides, optimisés et agréables à utiliser sur tous les appareils.",
    },
    {
      icon: <FaShieldAlt size={40} />,
      title: "Sécurité",
      description:
        "Nous développons des solutions fiables avec les bonnes pratiques de sécurité.",
    },
    {
      icon: <FaHeadset size={40} />,
      title: "Support",
      description:
        "Nous restons disponibles après la livraison pour vous accompagner.",
    },
  ];

  return (
    <section className="py-24 bg-slate-100">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <span className="text-blue-600 font-semibold uppercase">
            Pourquoi nous choisir ?
          </span>

          <h2 className="text-5xl font-bold mt-4">
            Une agence qui vous accompagne
          </h2>

          <p className="text-gray-600 mt-6 max-w-3xl mx-auto">
            Chez EK Solutions, nous mettons l'accent sur la qualité, la
            performance et la satisfaction de nos clients.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {reasons.map((reason, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:-translate-y-2 transition duration-300"
            >
              <div className="text-blue-600 mb-5">
                {reason.icon}
              </div>

              <h3 className="text-xl font-bold mb-3">
                {reason.title}
              </h3>

              <p className="text-gray-600">
                {reason.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;