import {
  login,
  register,
  searchMoviesByTitle,
  addFavoriteMovie,
  removeFavoriteMovie,
  updateUserProfile,
  getMovie,
  getDirector,
  getGenre,
  getFavorites,
  deleteAccount,
  searchMoviesByDirector,
} from "../services/API";

// Mock axios
jest.mock("axios", () => {
  const mockAxiosInstance = {
    get: jest.fn(),
    post: jest.fn(),
    put: jest.fn(),
    delete: jest.fn(),
    interceptors: {
      request: { use: jest.fn() },
      response: { use: jest.fn() },
    },
  };
  return {
    create: jest.fn(() => mockAxiosInstance),
    __mockInstance: mockAxiosInstance,
  };
});

const axios = require("axios");
const mockApi = axios.__mockInstance;

describe("API Service", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
  });

  describe("login", () => {
    test("throws error when username is missing", async () => {
      await expect(login("", "password")).rejects.toThrow(
        "Username and password are required."
      );
    });

    test("throws error when password is missing", async () => {
      await expect(login("user", "")).rejects.toThrow(
        "Username and password are required."
      );
    });

    test("returns user data on successful login", async () => {
      mockApi.post.mockResolvedValueOnce({
        status: 200,
        data: { token: "test-token", Username: "testuser" },
      });

      const result = await login("testuser", "password123");
      expect(result).toEqual({ username: "testuser", token: "test-token" });
      expect(localStorage.getItem("token")).toBe("test-token");
    });

    test("throws error on failed login", async () => {
      mockApi.post.mockRejectedValueOnce({
        response: { status: 401, data: {} },
      });

      await expect(login("bad", "creds")).rejects.toThrow(
        "Authentication failed. Please log in again."
      );
    });
  });

  describe("register", () => {
    test("throws error when required fields are missing", async () => {
      await expect(register("", "pass", "email@test.com")).rejects.toThrow(
        "Username, password, and email are required."
      );
    });

    test("returns true on successful registration", async () => {
      mockApi.post.mockResolvedValueOnce({
        status: 201,
        data: { token: "new-token" },
      });

      const result = await register(
        "newuser",
        "pass123",
        "new@test.com",
        "1990-01-01"
      );
      expect(result).toBe(true);
      expect(localStorage.getItem("token")).toBe("new-token");
    });
  });

  describe("searchMoviesByTitle", () => {
    test("throws error when search term is empty", async () => {
      await expect(searchMoviesByTitle("")).rejects.toThrow(
        "Please enter a movie title to search."
      );
    });

    test("throws error when search term is whitespace", async () => {
      await expect(searchMoviesByTitle("   ")).rejects.toThrow(
        "Please enter a movie title to search."
      );
    });
  });

  describe("addFavoriteMovie", () => {
    test("throws error when username is missing", async () => {
      await expect(addFavoriteMovie("", "movie1")).rejects.toThrow(
        "Username and movie ID are required to add a favorite."
      );
    });

    test("throws error when movieId is missing", async () => {
      await expect(addFavoriteMovie("user1", "")).rejects.toThrow(
        "Username and movie ID are required to add a favorite."
      );
    });
  });

  describe("removeFavoriteMovie", () => {
    test("throws error when username is missing", async () => {
      await expect(removeFavoriteMovie("", "movie1")).rejects.toThrow(
        "Username and movie ID are required to remove a favorite."
      );
    });
  });

  describe("updateUserProfile", () => {
    test("throws error when username is missing", async () => {
      await expect(
        updateUserProfile("", { email: "new@test.com" })
      ).rejects.toThrow("Username is required to update profile.");
    });

    test("throws error when userData is empty", async () => {
      await expect(updateUserProfile("user1", {})).rejects.toThrow(
        "Profile data is required to update."
      );
    });
  });

  describe("getMovie", () => {
    test("throws error when movieId is missing", async () => {
      await expect(getMovie("")).rejects.toThrow("Movie ID is required.");
    });
  });

  describe("getDirector", () => {
    test("throws error when director name is empty", async () => {
      await expect(getDirector("")).rejects.toThrow(
        "Director name is required."
      );
    });
  });

  describe("getGenre", () => {
    test("throws error when genre name is empty", async () => {
      await expect(getGenre("")).rejects.toThrow("Genre name is required.");
    });
  });

  describe("getFavorites", () => {
    test("throws error when username is missing", async () => {
      await expect(getFavorites("")).rejects.toThrow(
        "Username is required to fetch favorites."
      );
    });
  });

  describe("deleteAccount", () => {
    test("throws error when username is missing", async () => {
      await expect(deleteAccount("")).rejects.toThrow(
        "Username is required to delete account."
      );
    });
  });

  describe("searchMoviesByDirector", () => {
    test("throws error when director name is empty", async () => {
      await expect(searchMoviesByDirector("")).rejects.toThrow(
        "Director name is required to search."
      );
    });
  });
});
