import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { UserProvider } from "../../UserContext";
import RegistrationView from "../components/RegistrationView/RegistrationView";

jest.mock("../services/API", () => ({
  register: jest.fn(),
}));

const { register } = require("../services/API");

const mockNavigate = jest.fn();
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
}));

const renderRegistrationView = (props = {}) => {
  const defaultProps = { setLoggedIn: jest.fn() };
  return render(
    <UserProvider>
      <MemoryRouter>
        <RegistrationView {...defaultProps} {...props} />
      </MemoryRouter>
    </UserProvider>
  );
};

describe("RegistrationView", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
  });

  test("renders registration form fields", () => {
    renderRegistrationView();

    expect(screen.getByLabelText("Username")).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Birthday")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /register/i })
    ).toBeInTheDocument();
  });

  test("renders the title", () => {
    renderRegistrationView();
    expect(
      screen.getByText("The Donkey Archive User Registration")
    ).toBeInTheDocument();
  });

  test("shows error when required fields are empty", async () => {
    const user = userEvent.setup();
    renderRegistrationView();

    await user.click(screen.getByRole("button", { name: /register/i }));

    expect(
      screen.getByText(
        "Please fill in all required fields (username, password, and email)."
      )
    ).toBeInTheDocument();
  });

  test("calls register API and navigates on success", async () => {
    const setLoggedIn = jest.fn();
    register.mockResolvedValueOnce(true);

    const user = userEvent.setup();
    renderRegistrationView({ setLoggedIn });

    await user.type(screen.getByLabelText("Username"), "newuser");
    await user.type(screen.getByLabelText("Password"), "password123");
    await user.type(screen.getByLabelText("Email"), "new@test.com");
    await user.click(screen.getByRole("button", { name: /register/i }));

    expect(register).toHaveBeenCalledWith(
      "newuser",
      "password123",
      "new@test.com",
      ""
    );
    expect(setLoggedIn).toHaveBeenCalledWith(true);
    expect(mockNavigate).toHaveBeenCalledWith("/");
  });

  test("shows error on registration failure", async () => {
    register.mockRejectedValueOnce(new Error("Username already exists"));

    const user = userEvent.setup();
    renderRegistrationView();

    await user.type(screen.getByLabelText("Username"), "existinguser");
    await user.type(screen.getByLabelText("Password"), "pass123");
    await user.type(screen.getByLabelText("Email"), "test@test.com");
    await user.click(screen.getByRole("button", { name: /register/i }));

    expect(screen.getByText("Username already exists")).toBeInTheDocument();
  });
});
