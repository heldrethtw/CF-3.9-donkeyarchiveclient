import React, { useState } from "react";
import { Container, Form, Button, Row, Col, ListGroup, Alert } from "react-bootstrap";
import { getGenre } from "../../services/API";
import "./GenreView.scss";

const GenreView = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!searchTerm.trim()) {
      setError("Please enter a genre name to search.");
      return;
    }

    try {
      const response = await getGenre(searchTerm);
      const data = response.data;
      setMovies(Array.isArray(data) ? data : [data]);
      setError("");
    } catch (err) {
      setError(err.message || "Error searching for genre. Please try again later.");
      setMovies([]);
    }
  };

  return (
    <Container className="genre-view">
      <Row className="justify-content-md-center">
        <Col md={6}>
          <h1>Search for a Genre</h1>
          <Form onSubmit={handleSearch}>
            <Form.Group controlId="formGenreSearch">
              <Form.Label>Genre</Form.Label>
              <Form.Control
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </Form.Group>
            <Button variant="primary" type="submit">
              Search
            </Button>
          </Form>
          {error && <Alert variant="danger">{error}</Alert>}
          <ListGroup>
            {movies.map((movie) => (
              <ListGroup.Item key={movie._id}>{movie.Title}</ListGroup.Item>
            ))}
          </ListGroup>
        </Col>
      </Row>
    </Container>
  );
};

export default GenreView;
