import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { UserProvider } from "../../UserContext";
import LoginView from "../components/LoginView/LoginView";

// Mock the API module
jest.mock("../services/API", () => ({
  login: jest.fn(),
}));

const { login } = require("../services/API");

// Mock useNavigate
const mockNavigate = jest.fn();
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
}));

const renderLoginView = (props = {}) => {
  const defaultProps = { setLoggedIn: jest.fn() };
  return render(
    <UserProvider>
      <MemoryRouter>
        <LoginView {...defaultProps} {...props} />
      </MemoryRouter>
    </UserProvider>
  );
};

describe("LoginView", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
  });

  test("renders login form with username and password fields", () => {
    renderLoginView();

    expect(screen.getByLabelText("Username")).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /login/i })
    ).toBeInTheDocument();
  });

  test("renders the title", () => {
    renderLoginView();

    expect(
      screen.getByText("THE DONKEY ARCHIVE LOG IN")
    ).toBeInTheDocument();
  });

  test("shows error when submitting with empty fields", async () => {
    const user = userEvent.setup();
    renderLoginView();

    await user.click(screen.getByRole("button", { name: /login/i }));

    expect(
      screen.getByText("Please enter both username and password.")
    ).toBeInTheDocument();
  });

  test("shows error when only username is provided", async () => {
    const user = userEvent.setup();
    renderLoginView();

    await user.type(screen.getByLabelText("Username"), "testuser");
    await user.click(screen.getByRole("button", { name: /login/i }));

    expect(
      screen.getByText("Please enter both username and password.")
    ).toBeInTheDocument();
  });

  test("calls login API and navigates on success", async () => {
    const setLoggedIn = jest.fn();
    login.mockResolvedValueOnce({ username: "testuser", token: "abc123" });

    const user = userEvent.setup();
    renderLoginView({ setLoggedIn });

    await user.type(screen.getByLabelText("Username"), "testuser");
    await user.type(screen.getByLabelText("Password"), "password123");
    await user.click(screen.getByRole("button", { name: /login/i }));

    expect(login).toHaveBeenCalledWith("testuser", "password123");
    expect(setLoggedIn).toHaveBeenCalledWith(true);
    expect(mockNavigate).toHaveBeenCalledWith("/");
  });

  test("shows error message on login failure", async () => {
    login.mockRejectedValueOnce(new Error("Invalid credentials"));

    const user = userEvent.setup();
    renderLoginView();

    await user.type(screen.getByLabelText("Username"), "baduser");
    await user.type(screen.getByLabelText("Password"), "badpass");
    await user.click(screen.getByRole("button", { name: /login/i }));

    expect(screen.getByText("Invalid credentials")).toBeInTheDocument();
  });
});
