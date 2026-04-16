document.addEventListener("DOMContentLoaded", () => {
  const checkBtn = document.getElementById("check-answers");
  if (!checkBtn) return;

  checkBtn.addEventListener("click", () => {
    const options = document.querySelectorAll(".quiz-option");
    let score = 0;
    let total = 0;

    options.forEach(option => {
      if (option.dataset.correct === "true") {
        total++;
      }
    });

    options.forEach(option => {
      option.style.borderColor = "#1f2937";
      option.style.backgroundColor = "#020617";
    });

    const questions = document.querySelectorAll(".quiz-question");
    questions.forEach(question => {
      const selected = question.querySelector(".quiz-option.selected");
      if (selected && selected.dataset.correct === "true") {
        score++;
      }
    });

    const result = document.getElementById("quiz-result");
    result.textContent = `You got ${score} out of ${total} correct.`;

    options.forEach(option => {
      if (option.dataset.correct === "true") {
        option.style.borderColor = "#22c55e";
      }
    });
  });

  const options = document.querySelectorAll(".quiz-option");
  options.forEach(option => {
    option.addEventListener("click", () => {
      const question = option.closest(".quiz-question");
      const siblings = question.querySelectorAll(".quiz-option");
      siblings.forEach(btn => btn.classList.remove("selected"));
      option.classList.add("selected");
    });
  });
});
