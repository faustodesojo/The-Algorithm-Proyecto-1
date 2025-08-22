import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Users, Award, Target, Lightbulb } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Precisión",
      description: "Algoritmos desarrollados con precisión matemática para maximizar los rendimientos."
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Excelencia",
      description: "Comprometidos con la excelencia en cada aspecto de nuestro servicio."
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Innovación",
      description: "Constantemente innovando para mantenernos a la vanguardia del trading."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Confianza",
      description: "Construyendo relaciones duraderas basadas en la transparencia y confianza."
    }
  ];

  const team = [
    {
      name: "Zappettini Álvaro",
      role: "Fundador & CEO",
      description: "5 años de experiencia en mercados financieros y desarrollo de algoritmos de trading."
    },
    {
      name: "Martin Ignacio",
      role: "Fundador & Director de Estrategia",
      description: "Experto en inteligencia artificial y machine learning aplicado a finanzas."
    },
    {
      name: "Agustin Perez",
      role: "Vendedor N°1",
      description: "Especialista en análisis cuantitativo y gestión de riesgos financieros."
    }
  ];

  return (
    <>
      <Helmet>
        <title>Nosotros - The Algorithm PRO</title>
        <meta name="description" content="Conoce al equipo detrás de The Algorithm PRO. Expertos en trading automático y tecnología financiera con años de experiencia en los mercados." />
        <meta property="og:title" content="Nosotros - The Algorithm PRO" />
        <meta property="og:description" content="Conoce al equipo detrás de The Algorithm PRO. Expertos en trading automático y tecnología financiera con años de experiencia en los mercados." />
      </Helmet>

      {/* Hero Section */}
      <section className="hero-gradient pt-24 pb-20 tech-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-black text-[#0d3953] mb-6">
              Sobre <span className="gradient-text">Nosotros</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Somos un equipo de expertos en tecnología financiera dedicados a democratizar 
              el acceso a estrategias de trading profesionales.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-black text-[#0d3953] mb-6">
                Nuestra Historia
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                The Algorithm PRO nació de la visión de hacer accesible el trading profesional 
                a inversores de todos los niveles. Fundada en 2020 por un equipo de expertos 
                en finanzas cuantitativas e inteligencia artificial.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Después de años de investigación y desarrollo, hemos creado un sistema que 
                combina algoritmos avanzados con gestión de riesgos para ofrecer rendimientos 
                consistentes en el mercado de divisas.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Hoy, más de 1000 inversores confían en nuestro sistema para hacer crecer 
                su patrimonio de manera segura y automatizada.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <img  
                className="w-full h-auto rounded-2xl shadow-2xl" 
                alt="Equipo de The Algorithm PRO trabajando en oficina moderna"
               src="https://images.unsplash.com/photo-1570126618953-d437176e8c79" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-black text-[#0d3953] mb-6">
              Nuestros Valores
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Los principios que guían cada decisión y nos mantienen comprometidos 
              con el éxito de nuestros clientes.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-lg card-hover text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#28E9C4] to-[#20d4b8] rounded-xl flex items-center justify-center text-white mb-4 mx-auto">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-[#0d3953] mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-black text-[#0d3953] mb-6">
              Nuestro Equipo
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Profesionales con décadas de experiencia combinada en finanzas, 
              tecnología e inteligencia artificial.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-white rounded-2xl p-8 shadow-lg card-hover text-center"
              >
                <div className="w-24 h-24 bg-gradient-to-br from-[#0d3953] to-[#28E9C4] rounded-full mx-auto mb-6 flex items-center justify-center">
                  <Users className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-xl font-bold text-[#0d3953] mb-2">
                  {member.name}
                </h3>
                <p className="text-[#28E9C4] font-semibold mb-4">
                  {member.role}
                </p>
                <p className="text-gray-600">
                  {member.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section-padding bg-gradient-to-r from-[#0d3953] to-[#1a4a66] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-black mb-6">
              Nuestra Misión
            </h2>
            <p className="text-xl mb-8 max-w-4xl mx-auto opacity-90 leading-relaxed">
              Democratizar el acceso a estrategias de trading profesionales mediante tecnología 
              avanzada, permitiendo que cualquier persona pueda generar ingresos pasivos de 
              manera segura y consistente en los mercados financieros.
            </p>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 max-w-3xl mx-auto">
              <p className="text-lg opacity-90">
                "Creemos que todos merecen la oportunidad de hacer crecer su patrimonio 
                con las mismas herramientas que utilizan los profesionales de Wall Street."
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default About;