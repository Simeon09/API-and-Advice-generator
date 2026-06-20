const adviceNumber = document.getElementById("Headings");
const adviceContent = document.getElementById("paragraph");
const button = document.getElementById("dice");

async function getAdvice() {
  try {
    const response = await fetch(
      "https://api.adviceslip.com/advice"
    );

    const data = await response.json();

    adviceNumber.textContent = `ADVICE #${data.slip.id}`;
    adviceContent.textContent = `"${data.slip.advice}"`;
  } catch (error) {
    adviceText.textContent =
      "Failed to load advice. Please try again.";
  }
}

button.addEventListener("click", getAdvice);

// Load first advice when page opens
getAdvice();
