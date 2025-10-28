function About() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center  from-gray-100 to-gray-200 text-center px-6 py-16">
      <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
        👨‍💻 À propos de moi
      </h2>

      <p className="text-gray-700 max-w-3xl leading-relaxed mb-8">
        Je suis{" "}
        <span className="font-semibold text-blue-600">Foukeng Bavel</span>, un
        développeur web débutant passionné par la création d’interfaces modernes
        et dynamiques. J’ai commencé mon apprentissage avec
        <span className="font-semibold text-blue-600"> React.js </span> et
        <span className="font-semibold text-blue-600"> TailwindCSS</span>, deux
        technologies puissantes pour construire des sites web élégants et
        performants.
      </p>

      <p className="text-gray-700 max-w-2xl mb-10">
        Mon objectif est de devenir un développeur Full Stack compétent, capable
        de concevoir des applications complètes, du design jusqu’à la base de
        données. Ce portfolio est mon premier grand pas dans cette aventure 🚀.
      </p>

      <a
        href="/projects"
        className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:bg-blue-700 transition duration-300"
      >
        Voir mes projets
      </a>
    </section>
  );
}

export default About;
