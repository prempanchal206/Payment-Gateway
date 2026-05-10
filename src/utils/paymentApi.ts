export const makePayment = async (payload: unknown) => {
  const controller = new AbortController();

  const timeout = setTimeout(() => {
    controller.abort();
  }, 6000);

  try {
    const response = await fetch("/api/pay", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    clearTimeout(timeout);

    return await response.json();
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      return {
        success: false,
        status: "timeout",
        message: "Payment timed out",
      };
    }

    return {
      success: false,
      status: "failed",
      message: "Network error occurred",
    };
  }
};
