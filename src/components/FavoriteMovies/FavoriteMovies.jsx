import React, { useState, useEffect } from "react";
import { Alert, Container, Row, Col, ListGroup } from "react-bootstrap";
import { useUser } from "../../../UserContext";
import { getFavorites } from "../../services/API";
import "./FavoriteMovies.scss";

const FavoriteMovies = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { user } = useUser();

  useEffect(() => {
    const fetchMovies = async () => {
      if (!user?.username) {
        setError("You must be logged in to view favorites.");
        setLoading(false);
        return;
      }

      try {
        const response = await getFavorites(user.username);
        setMovies(Array.isArray(response.data) ? response.data : []);
        setError("");
      } catch (err) {
        setError(err.message || "Error loading favorite movies. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [user?.username]);

  if (loading) return <p>Loading...</p>;

  return (
    <Container className="favorite-movies">
      <Row className="justify-content-md-center">
        <Col md={6}>
          <h1>Your Favorite Movies</h1>
          {error && <Alert variant="danger">{error}</Alert>}
          {movies.length > 0 ? (
            <ListGroup>
              {movies.map((movie) => (
                <ListGroup.Item key={movie._id}>{movie.Title}</ListGroup.Item>
              ))}
            </ListGroup>
          ) : (
            !error && <p>No favorite movies found.</p>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default FavoriteMovies;
