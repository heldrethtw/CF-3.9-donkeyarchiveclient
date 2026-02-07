import React, { useState } from "react";
import { Form, Button, Alert, Container, Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useUser } from "../../../UserContext";
import { login } from "../../services/API";
import "./LoginView.scss";

const LoginView = ({ setLoggedIn }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();
  const { setUser } = useUser();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!username || !password) {
      setError("Please enter both username and password.");
      setSuccess("");
      return;
    }

    try {
      const result = await login(username, password);
      setUser({ username: result.username, token: result.token });
      setLoggedIn(true);
      setSuccess("Login successful! You are now logged in.");
      setError("");
      navigate("/");
    } catch (err) {
      setError(err.message || "Error logging in. Please try again later.");
      setSuccess("");
    }
  };

  return (
    <div className="login-view">
      <span>THE DONKEY ARCHIVE LOG IN</span>
      <Container>
        <Row className="justify-content-md-center">
          <Col md={6}>
            <Form onSubmit={handleLogin}>
              <Form.Group controlId="formLoginUsername">
                <Form.Label>Username</Form.Label>
                <Form.Control
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </Form.Group>
              <Form.Group controlId="formLoginPassword">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </Form.Group>
              {error && <Alert variant="danger">{error}</Alert>}
              {success && <Alert variant="success">{success}</Alert>}
              <Button variant="primary" type="submit">
                LOGIN
              </Button>
            </Form>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default LoginView;
