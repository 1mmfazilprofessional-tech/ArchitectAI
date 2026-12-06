const API_URL = "http://localhost:5000/api/analyze";

export const analyzeProject = async (projectIdea) => {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        projectIdea,
      }),
    });

    const data = await response.json();

    return data;
  } catch (error) {
    console.error(error);

    return {
      success: false,
      message: "Server Connection Failed",
    };
  }
};
