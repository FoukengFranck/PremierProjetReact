function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center  from-gray-100 to-gray-300 text-center px-6">
      {/* Titre principal */}
      <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
        <span className="text-blue-600">Salut 👋, je suis </span>
        <span className="bg-blue-600 text-white px-3 py-1 rounded-lg ml-2 shadow-md">
          F.K.B.F
        </span>
      </h1>

      {/* Sous-titre */}
      <h2 className="text-lg sm:text-xl font-medium text-gray-700 mb-6">
        Développeur web débutant, passionné par React et TailwindCSS.
      </h2>

      {/* Paragraphe de présentation */}
      <p className="text-gray-600 max-w-2xl leading-relaxed mb-8">
        J’apprends à créer des sites modernes, dynamiques et responsives avec{" "}
        <span className="text-blue-500 font-semibold">React</span> et{" "}
        <span className="text-blue-500 font-semibold">TailwindCSS</span>. Ce
        portfolio présente mes premiers projets, mes compétences et un moyen
        simple de me contacter.
      </p>

      <a
        href="/projects"
        className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:bg-blue-700 transition duration-300"
      >
        Voir mes projets
      </a>
    </main>
  );
}

export default Home;
