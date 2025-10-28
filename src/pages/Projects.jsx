function Projects() {
  const projects = [
    {
      title: "Gestionnaire de Notes",
      description:
        "Une application permettant d’ajouter des notes d’élèves et de calculer automatiquement la moyenne. Développée avec React et TailwindCSS.",
      link: "#",
    },
    {
      title: "Application Météo",
      description:
        "Une app météo simple qui affiche la température et la description du ciel d’une ville saisie par l’utilisateur via une API.",
      link: "#",
    },
    {
      title: "Portfolio Personnel",
      description:
        "Le site sur lequel vous êtes actuellement 😉 Conçu pour présenter mes compétences, projets et me contacter facilement.",
      link: "#",
    },
  ];

  return (
    <section className="min-h-screen  from-gray-100 to-gray-300 text-center flex flex-col items-center justify-center py-16 px-6">
      <h2 className="text-3xl font-bold text-gray-900 mb-4">
        🚀 Mes Projets Récents
      </h2>

      <p className="text-gray-700 max-w-2xl mb-12">
        Voici quelques projets que j’ai réalisés pendant ma formation en React
        et TailwindCSS. Chaque projet marque une étape importante dans mon
        apprentissage du développement web moderne.
      </p>

      {/* Grille des projets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-2 flex flex-col items-center p-6"
          >
            <div className="bg-blue-600 w-16 h-16 flex items-center justify-center rounded-full mb-4 text-white text-xl font-bold shadow-md">
              {index + 1}
            </div>

            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {project.title}
            </h3>
            <p className="text-gray-600 mb-6">{project.description}</p>

            <a
              href={project.link}
              className="bg-blue-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
            >
              Voir plus
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
