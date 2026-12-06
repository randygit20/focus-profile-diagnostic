// Focus Profile Diagnostic: collects answers, scores profiles and opens the results page.
document.addEventListener("DOMContentLoaded", () => {
  const quizForm = document.querySelector("#focus-quiz-form");

  // This script is also safe to load on pages that do not contain the quiz.
  if (!quizForm) return;

  const totalQuestions = 12;
  const progressFill = document.querySelector("#progress-fill");
  const progressLabel = document.querySelector("#progress-label");
  const progressPercent = document.querySelector("#progress-percent");
  const errorMessage = document.querySelector("#form-error");

  const profileNames = [
    "scroller",
    "avoider",
    "overthinker",
    "task-switcher",
    "inconsistent-worker"
  ];

  function updateProgress() {
    const answered = quizForm.querySelectorAll('input[type="radio"]:checked').length;
    const percentage = Math.round((answered / totalQuestions) * 100);

    if (progressFill) progressFill.style.width = `${percentage}%`;
    if (progressLabel) {
      progressLabel.textContent = `Question ${Math.min(answered + 1, totalQuestions)} of ${totalQuestions}`;
    }
    if (progressPercent) progressPercent.textContent = `${percentage}% complete`;
    if (errorMessage) errorMessage.textContent = "";
  }

  quizForm.addEventListener("change", updateProgress);

  quizForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const scores = Object.fromEntries(profileNames.map((name) => [name, 0]));
    const answers = [];

    for (let questionNumber = 1; questionNumber <= totalQuestions; questionNumber += 1) {
      const selectedAnswer = quizForm.querySelector(
        `input[name="q${questionNumber}"]:checked`
      );

      if (!selectedAnswer) {
        if (errorMessage) {
          errorMessage.textContent = `Please answer question ${questionNumber} before continuing.`;
        }
        document.querySelector(`#question-${questionNumber}`)?.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });
        return;
      }

      const profile = selectedAnswer.value;
      if (Object.prototype.hasOwnProperty.call(scores, profile)) {
        scores[profile] += 1;
        answers.push(profile);
      }
    }

    const highestScore = Math.max(...Object.values(scores));
    const tiedProfiles = profileNames.filter((name) => scores[name] === highestScore);

    // If there is a tie, use the most recently selected answer among the tied profiles.
    let winningProfile = tiedProfiles[0];
    if (tiedProfiles.length > 1) {
      for (let index = answers.length - 1; index >= 0; index -= 1) {
        if (tiedProfiles.includes(answers[index])) {
          winningProfile = answers[index];
          break;
        }
      }
    }

    window.location.href = `profiles.html?type=${encodeURIComponent(winningProfile)}`;
  });

  updateProgress();
});
