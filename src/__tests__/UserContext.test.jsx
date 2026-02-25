import React from "react";
import { render, screen, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { UserProvider, useUser } from "../../UserContext";

// Helper component to test the context
const TestConsumer = () => {
  const { user, setUser, logout } = useUser();
  return (
    <div>
      <span data-testid="username">{user.username}</span>
      <span data-testid="token">{user.token}</span>
      <button
        onClick={() => setUser({ username: "testuser", token: "abc123" })}
      >
        Set User
      </button>
      <button onClick={logout}>Logout</button>
    </div>
  );
};

describe("UserContext", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("provides default empty user state", () => {
    render(
      <UserProvider>
        <TestConsumer />
      </UserProvider>
    );

    expect(screen.getByTestId("username")).toHaveTextContent("");
    expect(screen.getByTestId("token")).toHaveTextContent("");
  });

  test("allows setting user data", async () => {
    const user = userEvent.setup();
    render(
      <UserProvider>
        <TestConsumer />
      </UserProvider>
    );

    await user.click(screen.getByText("Set User"));

    expect(screen.getByTestId("username")).toHaveTextContent("testuser");
    expect(screen.getByTestId("token")).toHaveTextContent("abc123");
  });

  test("logout clears user data and localStorage", async () => {
    const user = userEvent.setup();
    render(
      <UserProvider>
        <TestConsumer />
      </UserProvider>
    );

    // First set a user
    await user.click(screen.getByText("Set User"));
    expect(screen.getByTestId("username")).toHaveTextContent("testuser");

    // Then logout
    await user.click(screen.getByText("Logout"));
    expect(screen.getByTestId("username")).toHaveTextContent("");
    expect(screen.getByTestId("token")).toHaveTextContent("");
    expect(localStorage.getItem("token")).toBeNull();
  });

  test("restores user from localStorage on mount", () => {
    const storedUser = {
      username: "saveduser",
      email: "saved@test.com",
      birthday: "1990-01-01",
      token: "saved-token",
    };
    localStorage.setItem("user", JSON.stringify(storedUser));

    render(
      <UserProvider>
        <TestConsumer />
      </UserProvider>
    );

    expect(screen.getByTestId("username")).toHaveTextContent("saveduser");
    expect(screen.getByTestId("token")).toHaveTextContent("saved-token");
  });
});
