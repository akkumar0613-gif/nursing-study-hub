(function () {
  "use strict";

  const DATA = window.NURSING_ANATOMY_DATA;
  const STORAGE_KEY = "nurseprep_anatomy_v1";

  const defaultState = {
    darkMode: false,
    revisedNotes: [],
    bookmarkedNotes: [],
    bookmarkedMcqs: [],
    bestScore: 0
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      return {
        darkMode: Boolean(parsed.darkMode),
        revisedNotes: Array.isArray(parsed.revisedNotes) ? parsed.revisedNotes : [],
        bookmarkedNotes: Array.isArray(parsed.bookmarkedNotes) ? parsed.bookmarkedNotes : [],
        bookmarkedMcqs: Array.isArray(parsed.bookmarkedMcqs) ? parsed.bookmarkedMcqs : [],
        bestScore: Number(parsed.bestScore) || 0
      };
    } catch (_) {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // Ignore storage errors in restricted webviews
    }
  }

  let state = loadState();

  // Notes UI state
  let currentNoteFilter = "all";
  let noteSearchQuery = "";
  let openNoteIds = new Set([DATA.notes[0].id]);
  let allExpanded = false;

  // Quiz runtime state
  let quiz = {
    active: false,
    finished: false,
    mode: "practice", // "practice" | "exam"
    currentIndex: 0,
    answers: {}, // { [mcqId]: selectedIndex }
    reviewWrongOnly: false
  };

  // DOM References
  const el = {
    themeToggle: document.getElementById("themeToggle"),
    themeIcon: document.getElementById("themeIcon"),
    notesProgressText: document.getElementById("notesProgressText"),
    quizBestText: document.getElementById("quizBestText"),
    savedCountText: document.getElementById("savedCountText"),

    navBtns: document.querySelectorAll(".nav-btn"),
    views: document.querySelectorAll(".view-panel"),

    notesSearch: document.getElementById("notesSearch"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    filterRow: document.getElementById("notesFilterRow"),
    notesResultCount: document.getElementById("notesResultCount"),
    toggleExpandAllBtn: document.getElementById("toggleExpandAllBtn"),
    notesContainer: document.getElementById("notesContainer"),
    notesEmptyState: document.getElementById("notesEmptyState"),

    quizIntroCard: document.getElementById("quizIntroCard"),
    startQuizBtn: document.getElementById("startQuizBtn"),
    quizRunner: document.getElementById("quizRunner"),
    questionCounter: document.getElementById("questionCounter"),
    quizModeBadge: document.getElementById("quizModeBadge"),
    bookmarkQuestionBtn: document.getElementById("bookmarkQuestionBtn"),
    bookmarkQuestionIcon: document.getElementById("bookmarkQuestionIcon"),
    quitQuizBtn: document.getElementById("quitQuizBtn"),
    exitConfirmBanner: document.getElementById("exitConfirmBanner"),
    confirmExitYes: document.getElementById("confirmExitYes"),
    confirmExitNo: document.getElementById("confirmExitNo"),
    quizProgressBar: document.getElementById("quizProgressBar"),
    questionDots: document.getElementById("questionDots"),
    qSystemTag: document.getElementById("qSystemTag"),
    qLiveScore: document.getElementById("qLiveScore"),
    questionText: document.getElementById("questionText"),
    questionHint: document.getElementById("questionHint"),
    optionsContainer: document.getElementById("optionsContainer"),
    explanationBox: document.getElementById("explanationBox"),
    explanationVerdict: document.getElementById("explanationVerdict"),
    explanationText: document.getElementById("explanationText"),
    prevQBtn: document.getElementById("prevQBtn"),
    nextQBtn: document.getElementById("nextQBtn"),

    quizResultView: document.getElementById("quizResultView"),
    resultBadgeEmoji: document.getElementById("resultBadgeEmoji"),
    resultHeading: document.getElementById("resultHeading"),
    resultSubtext: document.getElementById("resultSubtext"),
    finalScoreNum: document.getElementById("finalScoreNum"),
    finalPercentBadge: document.getElementById("finalPercentBadge"),
    resCorrectCount: document.getElementById("resCorrectCount"),
    resWrongCount: document.getElementById("resWrongCount"),
    resSkipCount: document.getElementById("resSkipCount"),
    retakeQuizBtn: document.getElementById("retakeQuizBtn"),
    reviewWrongBtn: document.getElementById("reviewWrongBtn"),
    showAllReviewBtn: document.getElementById("showAllReviewBtn"),
    quizReviewList: document.getElementById("quizReviewList"),

    savedNotesList: document.getElementById("savedNotesList"),
    savedMcqsList: document.getElementById("savedMcqsList"),
    askResetBtn: document.getElementById("askResetBtn"),
    resetConfirmBanner: document.getElementById("resetConfirmBanner"),
    confirmResetYes: document.getElementById("confirmResetYes"),
    confirmResetNo: document.getElementById("confirmResetNo"),
    toast: document.getElementById("toast")
  };

  let toastTimer = null;
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.classList.add("hidden");
    }, 2200);
  }

  function applyTheme() {
    document.body.classList.toggle("dark", state.darkMode);
    el.themeIcon.textContent = state.darkMode ? "☀️" : "🌙";
  }

  function updateHeaderStats() {
    el.notesProgressText.textContent = `${state.revisedNotes.length} / ${DATA.notes.length}`;
    el.quizBestText.textContent = `${state.bestScore} / ${DATA.mcqs.length}`;
    const totalSaved = state.bookmarkedNotes.length + state.bookmarkedMcqs.length;
    el.savedCountText.textContent = String(totalSaved);
  }

  function switchTab(targetViewId) {
    el.navBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.target === targetViewId);
    });
    el.views.forEach((panel) => {
      panel.classList.toggle("active", panel.id === targetViewId);
    });
    if (targetViewId === "savedView") {
      renderSavedView();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---------------- NOTES RENDERING ----------------
  function getFilteredNotes() {
    const q = noteSearchQuery.trim().toLowerCase();
    return DATA.notes.filter((note) => {
      const isRevised = state.revisedNotes.includes(note.id);
      const isBookmarked = state.bookmarkedNotes.includes(note.id);

      if (currentNoteFilter === "revised" && !isRevised) return false;
      if (currentNoteFilter === "unrevised" && isRevised) return false;
      if (currentNoteFilter === "bookmarked" && !isBookmarked) return false;

      if (!q) return true;
      const haystack = [
        note.title,
        note.subtitle,
        note.keywords,
        note.highYield,
        ...note.points
      ]
        .join(" ")
        .replace(/<[^>]+>/g, " ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }

  function renderNotes() {
    const list = getFilteredNotes();
    el.notesContainer.innerHTML = "";
    el.notesResultCount.textContent = `Showing ${list.length} of ${DATA.notes.length} topics`;

    if (list.length === 0) {
      el.notesEmptyState.classList.remove("hidden");
      return;
    }
    el.notesEmptyState.classList.add("hidden");

    list.forEach((note) => {
      const isRevised = state.revisedNotes.includes(note.id);
      const isBookmarked = state.bookmarkedNotes.includes(note.id);
      const isOpen = openNoteIds.has(note.id);

      const card = document.createElement("article");
      card.className = `note-card${isOpen ? " open" : ""}${isRevised ? " is-revised" : ""}`;

      const pointsHtml = note.points.map((pt) => `<li>${pt}</li>`).join("");

      card.innerHTML = `
        <button class="note-header" type="button" aria-expanded="${isOpen}">
          <div class="note-title-wrap">
            <div class="note-emoji">${note.emoji}</div>
            <div>
              <h2 class="note-title">${note.title}</h2>
              <p class="note-sub">${note.subtitle}${isRevised ? " • ✓ Revised" : ""}</p>
            </div>
          </div>
          <span class="note-chevron">▼</span>
        </button>
        <div class="note-body">
          <ul class="note-points">${pointsHtml}</ul>
          <div class="high-yield-box">
            <strong>⚡ Nursing Exam Point:</strong>
            <span>${note.highYield}</span>
          </div>
          <div class="note-footer-actions">
            <button class="action-chip revise-btn ${isRevised ? "active-revised" : ""}" type="button">
              ${isRevised ? "✓ Revised" : "Mark as Revised"}
            </button>
            <button class="action-chip bookmark-btn ${isBookmarked ? "active-bookmark" : ""}" type="button">
              ${isBookmarked ? "★ Saved" : "☆ Save Note"}
            </button>
          </div>
        </div>
      `;

      const headerBtn = card.querySelector(".note-header");
      headerBtn.addEventListener("click", () => {
        if (openNoteIds.has(note.id)) {
          openNoteIds.delete(note.id);
        } else {
          openNoteIds.add(note.id);
        }
        renderNotes();
      });

      card.querySelector(".revise-btn").addEventListener("click", () => {
        toggleNoteRevised(note.id);
      });

      card.querySelector(".bookmark-btn").addEventListener("click", () => {
        toggleNoteBookmark(note.id);
      });

      el.notesContainer.appendChild(card);
    });
  }

  function toggleNoteRevised(noteId) {
    const idx = state.revisedNotes.indexOf(noteId);
    if (idx === -1) {
      state.revisedNotes.push(noteId);
      showToast("Topic marked as Revised ✓");
    } else {
      state.revisedNotes.splice(idx, 1);
      showToast("Removed from Revised");
    }
    saveState();
    updateHeaderStats();
    renderNotes();
  }

  function toggleNoteBookmark(noteId) {
    const idx = state.bookmarkedNotes.indexOf(noteId);
    if (idx === -1) {
      state.bookmarkedNotes.push(noteId);
      showToast("Note saved to Bookmarks ★");
    } else {
      state.bookmarkedNotes.splice(idx, 1);
      showToast("Note removed from Bookmarks");
    }
    saveState();
    updateHeaderStats();
    renderNotes();
  }

  // ---------------- QUIZ LOGIC ----------------
  function startQuiz() {
    const selectedMode = document.querySelector('input[name="quizMode"]:checked').value;
    quiz = {
      active: true,
      finished: false,
      mode: selectedMode,
      currentIndex: 0,
      answers: {},
      reviewWrongOnly: false
    };
    el.quizIntroCard.classList.add("hidden");
    el.quizResultView.classList.add("hidden");
    el.quizRunner.classList.remove("hidden");
    el.exitConfirmBanner.classList.add("hidden");
    renderQuizQuestion();
  }

  function calculateQuizCounts() {
    let correct = 0;
    let wrong = 0;
    let skipped = 0;
    DATA.mcqs.forEach((q) => {
      const ans = quiz.answers[q.id];
      if (ans === undefined) {
        skipped++;
      } else if (ans === q.correctIndex) {
        correct++;
      } else {
        wrong++;
      }
    });
    return { correct, wrong, skipped };
  }

  function renderQuizDots() {
    el.questionDots.innerHTML = "";
    DATA.mcqs.forEach((q, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "q-dot";
      dot.textContent = String(idx + 1);

      const ans = quiz.answers[q.id];
      if (idx === quiz.currentIndex) dot.classList.add("current");
      if (ans !== undefined) {
        if (quiz.mode === "practice") {
          dot.classList.add(ans === q.correctIndex ? "dot-correct" : "dot-wrong");
        } else {
          dot.classList.add("answered");
        }
      }

      dot.addEventListener("click", () => {
        quiz.currentIndex = idx;
        renderQuizQuestion();
      });

      el.questionDots.appendChild(dot);
    });

    const activeDot = el.questionDots.children[quiz.currentIndex];
    if (activeDot && typeof activeDot.scrollIntoView === "function") {
      activeDot.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }

  function renderQuizQuestion() {
    const q = DATA.mcqs[quiz.currentIndex];
    const total = DATA.mcqs.length;
    const selected = quiz.answers[q.id];
    const hasAnswered = selected !== undefined;

    el.questionCounter.textContent = `Q ${quiz.currentIndex + 1} / ${total}`;
    el.quizModeBadge.textContent = quiz.mode === "practice" ? "Study Mode" : "Exam Mode";
    el.quizProgressBar.style.width = `${((quiz.currentIndex + 1) / total) * 100}%`;

    const isSaved = state.bookmarkedMcqs.includes(q.id);
    el.bookmarkQuestionBtn.classList.toggle("saved", isSaved);
    el.bookmarkQuestionIcon.textContent = isSaved ? "★" : "☆";

    el.qSystemTag.textContent = q.system;
    const counts = calculateQuizCounts();
    el.qLiveScore.textContent =
      quiz.mode === "practice"
        ? `Score: ${counts.correct}`
        : `Attempted: ${total - counts.skipped}/${total}`;

    el.questionText.textContent = `${quiz.currentIndex + 1}. ${q.question}`;
    el.questionHint.textContent = q.hint;

    el.optionsContainer.innerHTML = "";
    const letters = ["A", "B", "C", "D"];

    q.options.forEach((optText, optIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";

      if (quiz.mode === "practice" && hasAnswered) {
        if (optIdx === q.correctIndex) {
          btn.classList.add("correct");
        } else if (optIdx === selected) {
          btn.classList.add("wrong");
        }
        btn.disabled = true;
      } else if (selected === optIdx) {
        btn.classList.add("selected");
      }

      btn.innerHTML = `
        <span class="option-key">${letters[optIdx]}</span>
        <span>${optText}</span>
      `;

      btn.addEventListener("click", () => handleSelectOption(q, optIdx));
      el.optionsContainer.appendChild(btn);
    });

    if (quiz.mode === "practice" && hasAnswered) {
      const isRight = selected === q.correctIndex;
      el.explanationBox.classList.remove("hidden");
      el.explanationVerdict.className = `verdict-banner ${isRight ? "ok" : "bad"}`;
      el.explanationVerdict.textContent = isRight
        ? "✅ Sahi Jawab! (Correct Answer)"
        : `❌ Galat Jawab — Sahi option ${letters[q.correctIndex]} hai`;
      el.explanationText.textContent = q.explanation;
    } else {
      el.explanationBox.classList.add("hidden");
    }

    el.prevQBtn.disabled = quiz.currentIndex === 0;
    el.nextQBtn.textContent =
      quiz.currentIndex === total - 1 ? "Finish & View Result ✓" : "Next →";

    renderQuizDots();
  }

  function handleSelectOption(question, optIdx) {
    if (quiz.mode === "practice" && quiz.answers[question.id] !== undefined) {
      return;
    }
    quiz.answers[question.id] = optIdx;
    renderQuizQuestion();
  }

  function finishQuiz() {
    quiz.active = false;
    quiz.finished = true;

    const { correct, wrong, skipped } = calculateQuizCounts();
    const total = DATA.mcqs.length;
    const percent = Math.round((correct / total) * 100);

    if (correct > state.bestScore) {
      state.bestScore = correct;
      saveState();
      updateHeaderStats();
    }

    el.quizRunner.classList.add("hidden");
    el.quizResultView.classList.remove("hidden");

    el.finalScoreNum.textContent = String(correct);
    el.finalPercentBadge.textContent = `${percent}%`;
    el.resCorrectCount.textContent = String(correct);
    el.resWrongCount.textContent = String(wrong);
    el.resSkipCount.textContent = String(skipped);

    if (percent >= 80) {
      el.resultBadgeEmoji.textContent = "🏆";
      el.resultHeading.textContent = "Shandaar Performance!";
      el.resultSubtext.textContent = "Aapki Anatomy preparation bahut strong hai.";
    } else if (percent >= 50) {
      el.resultBadgeEmoji.textContent = "👍";
      el.resultHeading.textContent = "Acchi Koshish!";
      el.resultSubtext.textContent = "Galat questions ki explanation revise karein aur dobara try karein.";
    } else {
      el.resultBadgeEmoji.textContent = "📚";
      el.resultHeading.textContent = "Revision Zaroori Hai";
      el.resultSubtext.textContent = "Pehle Short Notes padhein, phir quiz dubara attempt karein.";
    }

    el.reviewWrongBtn.classList.toggle("hidden", wrong === 0);
    quiz.reviewWrongOnly = false;
    el.showAllReviewBtn.classList.add("hidden");
    renderQuizReview();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderQuizReview() {
    const letters = ["A", "B", "C", "D"];
    el.quizReviewList.innerHTML = "";

    const items = DATA.mcqs.filter((q) => {
      if (!quiz.reviewWrongOnly) return true;
      const ans = quiz.answers[q.id];
      return ans !== undefined && ans !== q.correctIndex;
    });

    items.forEach((q) => {
      const ans = quiz.answers[q.id];
      const isSkip = ans === undefined;
      const isCorrect = ans === q.correctIndex;

      const card = document.createElement("article");
      card.className = `review-item ${
        isSkip ? "rev-skip" : isCorrect ? "rev-correct" : "rev-wrong"
      }`;

      const yourText = isSkip
        ? "Not Attempted"
        : `${letters[ans]}. ${q.options[ans]}`;
      const rightText = `${letters[q.correctIndex]}. ${q.options[q.correctIndex]}`;

      card.innerHTML = `
        <p class="review-q-title">Q${q.id}. ${q.question}</p>
        <p class="review-ans-line">
          <strong>Your Answer:</strong> ${yourText} ${isSkip ? "⚪" : isCorrect ? "✅" : "❌"}
        </p>
        ${
          !isCorrect
            ? `<p class="review-ans-line"><strong>Correct Answer:</strong> ${rightText}</p>`
            : ""
        }
        <div class="review-exp">
          <strong>💡 Explanation:</strong> ${q.explanation}
        </div>
      `;

      el.quizReviewList.appendChild(card);
    });
  }

  function toggleMcqBookmark(mcqId) {
    const idx = state.bookmarkedMcqs.indexOf(mcqId);
    if (idx === -1) {
      state.bookmarkedMcqs.push(mcqId);
      showToast("Question saved ★");
    } else {
      state.bookmarkedMcqs.splice(idx, 1);
      showToast("Question removed from Saved");
    }
    saveState();
    updateHeaderStats();
    if (quiz.active) {
      const currentQ = DATA.mcqs[quiz.currentIndex];
      if (currentQ && currentQ.id === mcqId) {
        const isSaved = state.bookmarkedMcqs.includes(mcqId);
        el.bookmarkQuestionBtn.classList.toggle("saved", isSaved);
        el.bookmarkQuestionIcon.textContent = isSaved ? "★" : "☆";
      }
    }
  }

  // ---------------- SAVED VIEW ----------------
  function renderSavedView() {
    const savedNotes = DATA.notes.filter((n) => state.bookmarkedNotes.includes(n.id));
    el.savedNotesList.innerHTML = "";

    if (savedNotes.length === 0) {
      el.savedNotesList.innerHTML = `
        <div class="empty-state">
          <p class="empty-desc">Abhi koi Anatomy note save nahi kiya gaya hai. Notes me "☆ Save Note" dabayein.</p>
        </div>
      `;
    } else {
      savedNotes.forEach((note) => {
        const div = document.createElement("div");
        div.className = "card";
        div.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <strong>${note.emoji} ${note.title}</strong>
            <button class="small-btn remove-note-btn" type="button">Remove</button>
          </div>
          <p class="muted-text" style="margin:6px 0 8px;">⚡ ${note.highYield}</p>
          <button class="text-btn open-in-notes-btn" type="button" style="padding-left:0;">Open Full Note →</button>
        `;
        div.querySelector(".remove-note-btn").addEventListener("click", () => {
          toggleNoteBookmark(note.id);
          renderSavedView();
        });
        div.querySelector(".open-in-notes-btn").addEventListener("click", () => {
          openNoteIds.add(note.id);
          currentNoteFilter = "all";
          noteSearchQuery = "";
          el.notesSearch.value = "";
          el.clearSearchBtn.classList.add("hidden");
          document.querySelectorAll("#notesFilterRow .chip").forEach((c) => {
            c.classList.toggle("active", c.dataset.filter === "all");
          });
          renderNotes();
          switchTab("notesView");
        });
        el.savedNotesList.appendChild(div);
      });
    }

    const savedMcqs = DATA.mcqs.filter((q) => state.bookmarkedMcqs.includes(q.id));
    el.savedMcqsList.innerHTML = "";

    if (savedMcqs.length === 0) {
      el.savedMcqsList.innerHTML = `
        <div class="empty-state">
          <p class="empty-desc">Abhi koi MCQ save nahi kiya gaya hai. Quiz ke dauran "☆ Save" par tap karein.</p>
        </div>
      `;
    } else {
      const letters = ["A", "B", "C", "D"];
      savedMcqs.forEach((q) => {
        const div = document.createElement("div");
        div.className = "card";
        div.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
            <strong style="font-size:0.92rem;">Q${q.id}. ${q.question}</strong>
            <button class="small-btn remove-mcq-btn" type="button">Remove</button>
          </div>
          <p class="muted-text" style="margin:4px 0 8px;">${q.hint}</p>
          <div class="review-exp">
            <strong>Answer:</strong> ${letters[q.correctIndex]}. ${q.options[q.correctIndex]}<br/>
            <span>${q.explanation}</span>
          </div>
        `;
        div.querySelector(".remove-mcq-btn").addEventListener("click", () => {
          toggleMcqBookmark(q.id);
          renderSavedView();
        });
        el.savedMcqsList.appendChild(div);
      });
    }
  }

  // ---------------- EVENT LISTENERS ----------------
  el.themeToggle.addEventListener("click", () => {
    state.darkMode = !state.darkMode;
    saveState();
    applyTheme();
  });

  el.navBtns.forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.target));
  });

  el.notesSearch.addEventListener("input", (e) => {
    noteSearchQuery = e.target.value;
    el.clearSearchBtn.classList.toggle("hidden", !noteSearchQuery);
    renderNotes();
  });

  el.clearSearchBtn.addEventListener("click", () => {
    noteSearchQuery = "";
    el.notesSearch.value = "";
    el.clearSearchBtn.classList.add("hidden");
    renderNotes();
  });

  el.filterRow.addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    currentNoteFilter = chip.dataset.filter;
    el.filterRow.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    renderNotes();
  });

  el.toggleExpandAllBtn.addEventListener("click", () => {
    allExpanded = !allExpanded;
    if (allExpanded) {
      DATA.notes.forEach((n) => openNoteIds.add(n.id));
      el.toggleExpandAllBtn.textContent = "Collapse All";
    } else {
      openNoteIds.clear();
      el.toggleExpandAllBtn.textContent = "Expand All";
    }
    renderNotes();
  });

  el.startQuizBtn.addEventListener("click", startQuiz);

  el.bookmarkQuestionBtn.addEventListener("click", () => {
    const currentQ = DATA.mcqs[quiz.currentIndex];
    if (currentQ) toggleMcqBookmark(currentQ.id);
  });

  el.quitQuizBtn.addEventListener("click", () => {
    el.exitConfirmBanner.classList.remove("hidden");
  });

  el.confirmExitNo.addEventListener("click", () => {
    el.exitConfirmBanner.classList.add("hidden");
  });

  el.confirmExitYes.addEventListener("click", () => {
    quiz.active = false;
    el.exitConfirmBanner.classList.add("hidden");
    el.quizRunner.classList.add("hidden");
    el.quizIntroCard.classList.remove("hidden");
  });

  el.prevQBtn.addEventListener("click", () => {
    if (quiz.currentIndex > 0) {
      quiz.currentIndex--;
      renderQuizQuestion();
    }
  });

  el.nextQBtn.addEventListener("click", () => {
    if (quiz.currentIndex < DATA.mcqs.length - 1) {
      quiz.currentIndex++;
      renderQuizQuestion();
    } else {
      finishQuiz();
    }
  });

  el.retakeQuizBtn.addEventListener("click", () => {
    el.quizResultView.classList.add("hidden");
    el.quizIntroCard.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  el.reviewWrongBtn.addEventListener("click", () => {
    quiz.reviewWrongOnly = true;
    el.reviewWrongBtn.classList.add("hidden");
    el.showAllReviewBtn.classList.remove("hidden");
    renderQuizReview();
  });

  el.showAllReviewBtn.addEventListener("click", () => {
    quiz.reviewWrongOnly = false;
    el.showAllReviewBtn.classList.add("hidden");
    const { wrong } = calculateQuizCounts();
    if (wrong > 0) el.reviewWrongBtn.classList.remove("hidden");
    renderQuizReview();
  });

  el.askResetBtn.addEventListener("click", () => {
    el.resetConfirmBanner.classList.remove("hidden");
  });

  el.confirmResetNo.addEventListener("click", () => {
    el.resetConfirmBanner.classList.add("hidden");
  });

  el.confirmResetYes.addEventListener("click", () => {
    const keepDark = state.darkMode;
    state = { ...defaultState, darkMode: keepDark };
    saveState();
    el.resetConfirmBanner.classList.add("hidden");
    updateHeaderStats();
    renderNotes();
    renderSavedView();
    showToast("All progress reset");
  });

  // Init
  applyTheme();
  updateHeaderStats();
  renderNotes();
})();
