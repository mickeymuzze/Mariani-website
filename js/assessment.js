/* Assessment quiz + appointment booking flow */

document.addEventListener("DOMContentLoaded", () => {
  initAssessmentQuiz();
  initAppointmentShowAll();
  initBookingBackLink();
});

function initBookingBackLink() {
  const back = document.getElementById("booking-back");
  if (!back) return;

  const from = new URLSearchParams(window.location.search).get("from");
  if (from === "quiz") {
    back.href = "assessment-quiz.html";
    back.textContent = "← Back to quiz";
  } else {
    back.href = "index.html";
    back.textContent = "← Back to home";
  }
}

function initAssessmentQuiz() {
  const form = document.getElementById("assessment-quiz");
  if (!form) return;

  const steps = [...form.querySelectorAll(".quiz-step")];
  const nextBtn = document.getElementById("quiz-next");
  const backBtn = document.getElementById("quiz-back");
  const errorEl = document.getElementById("quiz-error");
  const progressBar = document.getElementById("quiz-progress-bar");
  const stepLabel = document.getElementById("quiz-step-label");
  let index = 0;

  function showStep(i) {
    steps.forEach((step, n) => {
      const active = n === i;
      step.classList.toggle("is-active", active);
      step.hidden = !active;
    });
    index = i;
    backBtn.hidden = i === 0;
    nextBtn.textContent = i === steps.length - 1 ? "See appointment options" : "Next";
    if (stepLabel) stepLabel.textContent = `Step ${i + 1} of ${steps.length}`;
    if (progressBar) progressBar.style.width = `${((i + 1) / steps.length) * 100}%`;
    if (errorEl) errorEl.hidden = true;
  }

  function isStepValid(step) {
    const requiredRadios = [...step.querySelectorAll('input[type="radio"][required]')];
    if (requiredRadios.length) {
      const name = requiredRadios[0].name;
      return !!step.querySelector(`input[name="${name}"]:checked`);
    }

    const text = step.querySelector('input[type="text"][required]');
    if (text) return text.value.trim().length > 1;

    const checks = [...step.querySelectorAll('input[type="checkbox"][name="pathway"]')];
    if (checks.length) return checks.some((c) => c.checked);

    return true;
  }

  function collectAnswers() {
    const data = Object.fromEntries(new FormData(form).entries());
    data.pathway = [...form.querySelectorAll('input[name="pathway"]:checked')].map(
      (el) => el.value
    );
    return data;
  }

  nextBtn?.addEventListener("click", () => {
    const current = steps[index];
    if (!isStepValid(current)) {
      if (errorEl) errorEl.hidden = false;
      return;
    }

    if (index < steps.length - 1) {
      showStep(index + 1);
      return;
    }

    try {
      sessionStorage.setItem("assessmentQuiz", JSON.stringify(collectAnswers()));
    } catch (_) {
      /* ignore storage errors */
    }
    window.location.href = "select-appointment.html?from=quiz";
  });

  backBtn?.addEventListener("click", () => {
    if (index > 0) showStep(index - 1);
  });

  showStep(0);
}

function initAppointmentShowAll() {
  document.querySelectorAll(".appointment-desc").forEach((desc) => {
    const btn = desc.parentElement?.querySelector(".show-all");
    if (!btn) return;

    const full = desc.getAttribute("data-full") || desc.textContent;
    const limit = 120;
    if (full.length <= limit) return;

    const short = `${full.slice(0, limit).trim()}…`;
    desc.textContent = short;
    btn.hidden = false;

    btn.addEventListener("click", () => {
      const expanded = desc.classList.toggle("is-expanded");
      desc.textContent = expanded ? full : short;
      btn.textContent = expanded ? "SHOW LESS" : "SHOW ALL";
    });
  });
}
