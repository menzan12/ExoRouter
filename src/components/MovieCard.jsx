import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <div className="bg-white shadow-lg rounded-2xl overflow-hidden transition-transform hover:scale-105">
      <img
        src={movie.image}
        alt={movie.title}
        className="w-full h-64 object-cover"
      />
      <div className="p-4">
        <h2 className="text-xl font-semibold text-gray-800">{movie.title}</h2>
        <p className="text-yellow-500 font-medium mt-2">⭐ {movie.rating}</p>
        <Link
          to={`/movie/${movie.id}`}
          className="inline-block mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Voir plus
        </Link>
      </div>
    </div>
  );
}

export default MovieCard;
