// Profile content and results-page rendering.
// The keys below must match the radio input values in quiz.html.
const profiles = {
  scroller: {
    title: "The Scroller",
    image: "images1/thescroller.png",
    introduction: "Your attention is frequently pulled towards your phone, social media and other digital distractions.",
    explanation: "You may sit down with a clear intention to work, only to find yourself checking notifications, opening apps or scrolling without deciding to. The problem is not simply screen time; it is the repeated interruption of your attention and the time it takes to return to meaningful work.",
    characteristics: "You check your phone automatically, underestimate how long you spend online, and find it difficult to leave notifications unanswered. Short breaks can easily become extended browsing sessions.",
    triggers: "Visible notifications, an unlocked phone nearby, boredom, uncomfortable tasks, and apps designed to keep you scrolling can all trigger the habit.",
    recommendations: [
      "Move distracting apps off your home screen and disable non-essential notifications.",
      "Keep your phone outside arm's reach during one focused work session.",
      "Decide in advance when you will check messages or social media instead of checking whenever the urge appears."
    ],
    challenge: "Complete one 25-minute work session with your phone out of reach and non-essential notifications switched off. Record what you completed before checking your phone."
  },
  avoider: {
    title: "The Avoider",
    image: "images1/theavoider.png",
    introduction: "You tend to delay tasks that feel difficult, uncomfortable, uncertain or overwhelming.",
    explanation: "You may know what needs to be done but struggle to begin. Putting the task off can provide temporary relief, but the work remains and often becomes more stressful as the deadline approaches. Avoidance is frequently a response to discomfort, not proof that you are lazy.",
    characteristics: "You postpone important work, wait for the right mood, choose easier activities first, or become productive only when a deadline creates pressure.",
    triggers: "Large or unclear tasks, fear of making mistakes, uncertainty about the first step, perfectionistic expectations and the possibility of failure can all make starting harder.",
    recommendations: [
      "Reduce the task to a first action that can be completed in five minutes.",
      "Use a short start timer: commit to working for just 10 minutes before deciding whether to continue.",
      "Define what 'good enough for this session' means so you do not need to solve the entire task at once."
    ],
    challenge: "Choose one task you have been postponing. Write its first physical action, set a 10-minute timer and begin before you feel fully ready."
  },
  overthinker: {
    title: "The Overthinker",
    image: "images1/theoverthinker.png",
    introduction: "You spend considerable time analysing, planning or searching for the perfect approach before taking action.",
    explanation: "Thinking can help you make better decisions, but too much analysis can become a form of delay. You may keep researching, comparing options or revising your plan because you want certainty before you begin. Progress often requires acting with enough information, then learning from the result.",
    characteristics: "You repeatedly revise plans, second-guess decisions, research beyond what the task requires, or feel reluctant to share work until it seems perfect.",
    triggers: "Ambiguous goals, fear of making the wrong choice, high expectations, too many options and uncertainty about how your work will be judged can keep you in analysis mode.",
    recommendations: [
      "Set a decision deadline and choose the best available option when it arrives.",
      "Separate planning time from execution time; once the plan is clear enough, move to the first action.",
      "Use a rough first draft or prototype to make progress visible before refining it."
    ],
    challenge: "Pick one task you have been thinking about. Give yourself 10 minutes to plan, then spend 20 minutes producing a rough first version without editing for perfection."
  },
  "task-switcher": {
    title: "The Task-Switcher",
    image: "images1/thetaskswitcher.png",
    introduction: "Your biggest problem isn't laziness; it's fragmented attention. Your focus is often pulled between tasks before you have a chance to finish one.",
    explanation: "You move between tasks, tabs and ideas frequently. Each switch can make it harder to return to the work that matters most. You may feel busy throughout the day without making meaningful progress on your highest-priority work.",
    characteristics: "You may start several tasks at once, check notifications during focused work, and find it difficult to remember where you left off. You often respond to whatever feels most urgent or interesting in the moment.",
    triggers: "Frequent notifications, unclear priorities, open browser tabs, interruptions and trying to keep too many tasks in mind can trigger repeated task-switching.",
    recommendations: [
      "Choose one priority task and write down its next small step before you begin.",
      "Silence non-essential notifications and close tabs that are unrelated to the task.",
      "Keep a short distraction list. Write down unrelated thoughts or tasks and return to them after your focus session."
    ],
    challenge: "For your next work session, focus on one task for 20 minutes before opening another tab or switching activities. Keep a note of anything that tries to pull your attention away."
  },
  "inconsistent-worker": {
    title: "The Inconsistent Worker",
    image: "images1/theinconsistentworker.png",
    introduction: "You can make progress, but maintaining a steady routine and following through consistently is difficult.",
    explanation: "Your productivity may come in bursts. You might have highly focused days followed by periods of little progress, making it difficult to build momentum. A routine that depends on feeling motivated or having a perfect day is often too fragile to last.",
    characteristics: "You start new routines enthusiastically, miss a session and struggle to resume, or repeatedly feel that you need a fresh start on Monday or next month.",
    triggers: "Unrealistic schedules, changing energy levels, unclear routines, all-or-nothing expectations and treating one missed day as total failure can interrupt consistency.",
    recommendations: [
      "Choose a small daily minimum that is realistic even on a difficult day.",
      "Attach the habit to an existing routine or a specific time and place.",
      "Use a simple tracker and focus on restarting quickly after a missed session rather than protecting a perfect streak."
    ],
    challenge: "Choose one important habit and define a version you can complete in 10 minutes. Complete it today, then decide exactly when and where you will repeat it tomorrow."
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const profileType = params.get("type");
  const profile = profiles[profileType];

  if (!profile) {
    window.location.replace("quiz.html");
    return;
  }

  const setText = (id, value) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  };

  // profile-title contains a nested span; update the span, not the whole heading.
  setText("profile-type", profile.title.replace(/^The\s+/i, ""));
  setText("profile-article", profileType === "inconsistent-worker" ? "an" : "a");
  const profileImage = document.getElementById("profile-image");
  if (profileImage) {
    profileImage.src = profile.image;
    profileImage.alt = `${profile.title} illustration`;
  }

  setText("profile-name", profile.title);
  setText("profile-introduction", profile.introduction);
  setText("profile-explanation", profile.explanation);
  setText("profile-characteristics", profile.characteristics);
  setText("profile-triggers", profile.triggers);
  setText("challenge-action", profile.challenge);

  const recommendationsList = document.getElementById("profile-recommendations");
  if (recommendationsList) {
    recommendationsList.replaceChildren();
    profile.recommendations.forEach((recommendation) => {
      const item = document.createElement("li");
      item.textContent = recommendation;
      recommendationsList.appendChild(item);
    });
  }

  document.title = `${profile.title} | Reclaim Focus Profile`;
});
