import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Card, Button, Alert, Spinner } from "react-bootstrap";
import { useUser } from "../../../UserContext";
import { getMovie, addFavoriteMovie } from "../../services/API";
import "./MovieDetailView.scss";

const MovieDetailView = () => {
  const [movie, setMovie] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const { movieId } = useParams();
  const { user } = useUser();

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const response = await getMovie(movieId);
        setMovie(response.data);
        setError("");
      } catch (err) {
        setError(err.message || "Error fetching movie. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchMovie();
  }, [movieId]);

  const handleAddFavorite = async () => {
    if (!user?.username) {
      setError("You must be logged in to add favorites.");
      return;
    }
    try {
      await addFavoriteMovie(user.username, movie._id);
      setError("");
    } catch (err) {
      setError(err.message || "Error adding favorite movie. Please try again later.");
    }
  };

  if (loading) return <Spinner animation="border" />;
  if (!movie) return <Alert variant="danger">{error || "Movie not found."}</Alert>;

  return (
    <Card className="movie-detail-view">
      <Card.Body>
        <Card.Title>{movie.Title}</Card.Title>
        <Card.Text>{movie.Description}</Card.Text>
        <Card.Text>Director: {movie.Director?.Name || "Unknown"}</Card.Text>
        <Card.Text>Genre: {movie.Genre?.Name || "Unknown"}</Card.Text>
        <Card.Text>Release Year: {movie.ReleaseYear}</Card.Text>
        <Card.Text>Rating: {movie.Rating}</Card.Text>
        <Button variant="primary" onClick={handleAddFavorite}>
          Add to Favorites
        </Button>
        <Link to="/movies">
          <Button variant="link">Back</Button>
        </Link>
        {error && <Alert variant="danger" className="mt-2">{error}</Alert>}
      </Card.Body>
    </Card>
  );
};

export default MovieDetailView;
