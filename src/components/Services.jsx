import { FaLaptopCode, FaMobileAlt, FaDatabase } from "react-icons/fa";

const Services = () => {
  const services = [
    {
      icon: <FaLaptopCode size={45} />,
      title: "Création de sites web",
      desc: "Des sites modernes, rapides et optimisés pour votre entreprise.",
    },
    {
      icon: <FaMobileAlt size={45} />,
      title: "Applications Web",
      desc: "Des applications sur mesure adaptées à vos besoins.",
    },
    {
      icon: <FaDatabase size={45} />,
      title: "Logiciels de gestion",
      desc: "Solutions de gestion performantes pour PME et entreprises.",
    },
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center mb-16">
          Mes Services
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {services.map((service, index) => (
            <div
              key={index}
              className="rounded-2xl shadow-lg p-10 hover:scale-105 transition duration-300"
            >
              <div className="text-blue-600 mb-6">
                {service.icon}
              </div>

              <h3 className="text-2xl font-bold mb-4">
                {service.title}
              </h3>

              <p className="text-gray-600">
                {service.desc}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Services;