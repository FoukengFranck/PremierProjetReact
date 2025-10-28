import { useState } from "react";

function Contact() {
  // État pour gérer le message de confirmation
  const [formSent, setFormSent] = useState(false);

  // Fonction appelée lors du clic sur "Envoyer"
  const handleSubmit = (e) => {
    e.preventDefault(); // empêche le rechargement automatique de la page
    setFormSent(true); // affiche le message de confirmation
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      <div className="text-center mb-6">
        <h2 className="m-2 text-3xl font-bold text-gray-800">
          Contactez-moi 📬
        </h2>

        <p className="text-blue-600 font-medium">
          Vous pouvez m’écrire via ce petit formulaire.
          <br />
          Je vous répondrai dès que possible !
        </p>
      </div>

      {!formSent ? (
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 w-full max-w-md bg-white p-6 rounded-2xl shadow-md"
        >
          <label className="text-gray-700 font-semibold" htmlFor="nom">
            Nom
          </label>
          <input
            id="nom"
            type="text"
            placeholder="Votre nom"
            required
            className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <label className="text-gray-700 font-semibold" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="Votre email"
            required
            className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <label className="text-gray-700 font-semibold" htmlFor="message">
            Message
          </label>
          <textarea
            id="message"
            placeholder="Votre message"
            rows="4"
            required
            className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>

          <button
            type="submit"
            className="bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-blue-800 transition duration-300"
          >
            Envoyer
          </button>
        </form>
      ) : (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative max-w-md text-center shadow">
          ✅ Merci ! Votre message a bien été envoyé.
          <button
            onClick={() => setFormSent(false)}
            className="block mt-4 text-blue-500 underline hover:text-blue-700"
          >
            Envoyer un autre message
          </button>
        </div>
      )}
    </div>
  );
}

export default Contact;
