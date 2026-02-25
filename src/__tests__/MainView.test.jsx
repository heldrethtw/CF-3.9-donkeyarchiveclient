import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { UserProvider } from "../../UserContext";
import MainView from "../components/MainView/MainView";

// Mock useNavigate
const mockNavigate = jest.fn();
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
}));

const renderMainView = (userState = null) => {
  if (userState) {
    localStorage.setItem("user", JSON.stringify(userState));
  }
  return render(
    <UserProvider>
      <MemoryRouter>
        <MainView />
      </MemoryRouter>
    </UserProvider>
  );
};

describe("MainView", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
  });

  test("renders welcome heading", () => {
    renderMainView();
    expect(
      screen.getByText("Welcome to the Donkey Archive")
    ).toBeInTheDocument();
  });

  test("shows Login and Register buttons when not logged in", () => {
    renderMainView();

    expect(
      screen.getByRole("button", { name: /login/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /register/i })
    ).toBeInTheDocument();
  });

  test("shows navigation buttons when logged in", () => {
    renderMainView({
      username: "testuser",
      email: "test@test.com",
      birthday: "",
      token: "test-token",
    });

    expect(
      screen.getByRole("button", { name: /movies/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /directors/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /genres/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /favorites/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /logout/i })
    ).toBeInTheDocument();
  });

  test("navigates to login when Login button is clicked", async () => {
    const user = userEvent.setup();
    renderMainView();

    await user.click(screen.getByRole("button", { name: /^login$/i }));
    expect(mockNavigate).toHaveBeenCalledWith("/login");
  });

  test("navigates to register when Register button is clicked", async () => {
    const user = userEvent.setup();
    renderMainView();

    await user.click(screen.getByRole("button", { name: /register/i }));
    expect(mockNavigate).toHaveBeenCalledWith("/register");
  });

  test("renders footer with copyright", () => {
    renderMainView();
    expect(
      screen.getByText(/2024 Donkey Archive. All rights reserved./i)
    ).toBeInTheDocument();
  });
});
