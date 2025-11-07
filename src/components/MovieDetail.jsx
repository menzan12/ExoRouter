import { useParams, Link } from "react-router-dom";
import { movies } from "../data/movies";

function MovieDetail() {
  const { id } = useParams();
  const movie = movies.find((m) => m.id === Number(id));

  if (!movie) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
        <h2 className="text-2xl font-semibold text-gray-700">
          Film introuvable 😢
        </h2>
        <Link
          to="/"
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Retour à l'accueil
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8 flex flex-col items-center">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">{movie.title}</h1>

      <img
        src={movie.image}
        alt={movie.title}
        className="w-full max-w-lg rounded-xl shadow-lg mb-6"
      />

      <p className="text-gray-700 text-lg text-center max-w-2xl mb-8">
        {movie.description}
      </p>

      <div className="w-full flex justify-center mb-8">
        <iframe
          width="700"
          height="400"
          src={movie.trailer}
          title={movie.title}
          className="rounded-xl shadow-xl"
          allowFullScreen
        ></iframe>
      </div>

      <Link
        to="/"
        className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
      >
        Retour à l'accueil
      </Link>
    </div>
  );
}

export default MovieDetail;
