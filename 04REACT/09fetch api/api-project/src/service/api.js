const fetchPhotos = async (limit = 10, signal) => {
  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/photos?_limit=${limit}`,
      {
        method: "GET",
        signal,
        headers: {
          Accept: "application/json",
        },
      }
    );

    if (!response.ok) {
      throw new Error(
        `HTTP ${response.status}: ${response.statusText}`
      );
    }

    return await response.json();
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error("Request was cancelled.");
    }

    if (error instanceof TypeError) {
      throw new Error(
        "Network error. Please check your internet connection."
      );
    }

    throw error;
  }
};

export default fetchPhotos;