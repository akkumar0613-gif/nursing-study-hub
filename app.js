(function () {
  "use strict";

  const SUBJECTS = window.NURSING_SUBJECTS || [];
  const CONTENT = window.NURSING_CONTENT || {};
  const STORAGE_KEY = "nurseprep_hub_v2";
  const LEGACY_ANATOMY_KEY = "nurseprep_anatomy_v1";

  function createEmptySubjectProgress() {
    return {
      revisedNotes: [],
      bookmarkedNotes: [],
      bookmarkedMcqs: [],
      bestScore: 0
    };
  }

  function createDefaultState() {
    const subjectsProgress = {};
    SUBJECTS.forEach((s) => {
      subjectsProgress[s.id] = createEmptySubjectProgress();
    });
    return {
      darkMode: false,
      activeSubjectId: "anatomy",
      subjects: subjectsProgress
    };
  }

  function loadState() {
    const base = createDefaultState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        base.darkMode = Boolean(parsed.darkMode);
        if (parsed.activeSubjectId && CONTENT[parsed.activeSubjectId]) {
          base.activeSubjectId = parsed.activeSubjectId;
        }
        if (parsed.subjects && typeof parsed.subjects === "object") {
          SUBJECTS.forEach((s) => {
            const sub = parsed.subjects[s.id];
            if (sub) {
              base.subjects[s.id] = {
                revisedNotes: Array.isArray(sub.revisedNotes) ? sub.revisedNotes : [],
                bookmarkedNotes: Array.isArray(sub.bookmarkedNotes) ? sub.bookmarkedNotes : [],
                bookmarkedMcqs: Array.isArray(sub.bookmarkedMcqs) ? sub.bookmarkedMcqs : [],
                bestScore: Number(sub.bestScore) || 0
              };
            }
          });
        }
        return base;
      }

      // Migrate legacy Anatomy v1 progress if present
      const legacyRaw = localStorage.getItem(LEGACY_ANATOMY_KEY);
      if (legacyRaw) {
        const legacy = JSON.parse(legacyRaw);
        base.darkMode = Boolean(legacy.darkMode);
        base.subjects.anatomy = {
          revisedNotes: Array.isArray(legacy.revisedNotes) ? legacy.revisedNotes : [],
          bookmarkedNotes: Array.isArray(legacy.bookmarkedNotes) ? legacy.bookmarkedNotes : [],
          bookmarkedMcqs: Array.isArray(legacy.bookmarkedMcqs) ? legacy.bookmarkedMcqs : [],
          bestScore: Number(legacy.bestScore) || 0
        };
      }
    } catch (_) {
      // Ignore storage errors in restricted webviews
    }
    return base;
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // Ignore storage errors in restricted webviews
    }
  }

  let state = loadState();
  let currentViewId = "homeView";
  let currentSemesterFilter = "all";

  // Notes UI state
  let currentNoteFilter = "all";
  let noteSearchQuery = "";
  let openNoteIds = new Set();
  let allExpanded = false;

  // Quiz runtime state
  let quiz = {
    active: false,
    finished: false,
    mode: "practice",
    currentIndex: 0,
    answers: {},
    reviewWrongOnly: false
  };

  function getSubjectMeta(id) {
    return SUBJECTS.find((s) => s.id === id) || SUBJECTS[0];
  }

  function getSubjectData(id) {
    return CONTENT[id] || { notes: [], mcqs: [] };
  }

  function getSubjectProgress(id) {
    if (!state.subjects[id]) {
      state.subjects[id] = createEmptySubjectProgress();
    }
    return state.subjects[id];
  }

  function openFirstNoteForActiveSubject() {
    const notes = getSubjectData(state.activeSubjectId).notes;
    openNoteIds = new Set(notes.length > 0 ? [notes[0].id] : []);
    allExpanded = false;
    el.toggleExpandAllBtn.textContent = "Expand All";
  }

  // DOM References
  const el = {
    themeToggle: document.getElementById("themeToggle"),
    themeIcon: document.getElementById("themeIcon"),
    headerSubjectTag: document.getElementById("headerSubjectTag"),
    statLabelNotes: document.getElementById("statLabelNotes"),
    statLabelQuiz: document.getElementById("statLabelQuiz"),
    notesProgressText: document.getElementById("notesProgressText"),
    quizBestText: document.getElementById("quizBestText"),
    savedCountText: document.getElementById("savedCountText"),

    navBtns: document.querySelectorAll(".nav-btn"),
    views: document.querySelectorAll(".view-panel"),

    subjectsGrid: document.getElementById("subjectsGrid"),

    notesBackHomeBtn: document.getElementById("notesBackHomeBtn"),
    notesSubjectPills: document.getElementById("notesSubjectPills"),
    notesSearch: document.getElementById("notesSearch"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    filterRow: document.getElementById("notesFilterRow"),
    notesResultCount: document.getElementById("notesResultCount"),
    toggleExpandAllBtn: document.getElementById("toggleExpandAllBtn"),
    notesContainer: document.getElementById("notesContainer"),
    notesEmptyState: document.getElementById("notesEmptyState"),

    quizSubjectSwitchBar: document.getElementById("quizSubjectSwitchBar"),
    quizBackHomeBtn: document.getElementById("quizBackHomeBtn"),
    quizSubjectPills: document.getElementById("quizSubjectPills"),
    quizSubjectBadge: document.getElementById("quizSubjectBadge"),
    quizIntroTitle: document.getElementById("quizIntroTitle"),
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
    finalTotalNum: document.getElementById("finalTotalNum"),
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
    const totalSavedAll = SUBJECTS.reduce((acc, s) => {
      const p = getSubjectProgress(s.id);
      return acc + p.bookmarkedNotes.length + p.bookmarkedMcqs.length;
    }, 0);

    if (currentViewId === "homeView" || currentViewId === "savedView") {
      const readySubjects = SUBJECTS.filter((s) => s.ready);
      const totalNotes = readySubjects.reduce((acc, s) => acc + getSubjectData(s.id).notes.length, 0);
      const totalRevised = readySubjects.reduce((acc, s) => acc + getSubjectProgress(s.id).revisedNotes.length, 0);
      const totalMcqs = readySubjects.reduce((acc, s) => acc + getSubjectData(s.id).mcqs.length, 0);
      const totalBest = readySubjects.reduce((acc, s) => acc + getSubjectProgress(s.id).bestScore, 0);

      el.headerSubjectTag.textContent = currentViewId === "homeView" ? `${SUBJECTS.length} Subjects` : "Saved";
      el.statLabelNotes.textContent = "Total Revised";
      el.statLabelQuiz.textContent = "Total Best";
      el.notesProgressText.textContent = `${totalRevised} / ${totalNotes}`;
      el.quizBestText.textContent = `${totalBest} / ${totalMcqs}`;
      el.savedCountText.textContent = String(totalSavedAll);
      return;
    }

    const meta = getSubjectMeta(state.activeSubjectId);
    const data = getSubjectData(state.activeSubjectId);
    const prog = getSubjectProgress(state.activeSubjectId);

    el.headerSubjectTag.textContent = meta.name || meta.title;
    el.statLabelNotes.textContent = "Notes Revised";
    el.statLabelQuiz.textContent = "Quiz Best";
    el.notesProgressText.textContent = `${prog.revisedNotes.length} / ${data.notes.length}`;
    el.quizBestText.textContent = `${prog.bestScore} / ${data.mcqs.length}`;
    el.savedCountText.textContent = String(totalSavedAll);
  }

  function selectSubject(subjectId, resetQuizToIntro = true) {
    const meta = getSubjectMeta(subjectId);
    if (!meta || !meta.ready) {
      showToast(`${meta ? meta.title : "Yeh subject"} jald hi add kiya jayega!`);
      return false;
    }
    if (state.activeSubjectId !== subjectId) {
      state.activeSubjectId = subjectId;
      saveState();
      noteSearchQuery = "";
      el.notesSearch.value = "";
      el.clearSearchBtn.classList.add("hidden");
      currentNoteFilter = "all";
      el.filterRow.querySelectorAll(".chip").forEach((c) => {
        c.classList.toggle("active", c.dataset.filter === "all");
      });
      openFirstNoteForActiveSubject();
    }
    if (resetQuizToIntro) {
      quiz.active = false;
      quiz.finished = false;
      el.quizRunner.classList.add("hidden");
      el.quizResultView.classList.add("hidden");
      el.quizIntroCard.classList.remove("hidden");
      el.quizSubjectSwitchBar.classList.remove("hidden");
    }
    renderSubjectPills();
    updateQuizIntroMeta();
    renderNotes();
    updateHeaderStats();
    return true;
  }

  function switchTab(targetViewId) {
    currentViewId = targetViewId;
    el.navBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.target === targetViewId);
    });
    el.views.forEach((panel) => {
      panel.classList.toggle("active", panel.id === targetViewId);
    });

    if (targetViewId === "homeView") {
      renderHomeView();
    } else if (targetViewId === "notesView") {
      renderSubjectPills();
      renderNotes();
    } else if (targetViewId === "quizView") {
      renderSubjectPills();
      updateQuizIntroMeta();
    } else if (targetViewId === "savedView") {
      renderSavedView();
    }

    updateHeaderStats();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---------------- HOME VIEW ----------------
  function renderHomeView() {
    el.subjectsGrid.innerHTML = "";
    const semesterButtons = document.querySelectorAll('#semesterFilters .chip');
    semesterButtons.forEach((btn) => {
      btn.classList.toggle('active', String(btn.dataset.sem) === String(currentSemesterFilter));
    });

    const list = SUBJECTS.filter((sub) => {
      if (currentSemesterFilter === 'all') return true;
      return String(sub.semester) === String(currentSemesterFilter);
    });

    list.forEach((sub) => {
      const data = getSubjectData(sub.id);
      const prog = getSubjectProgress(sub.id);
      const ready = !!sub.ready && !!CONTENT[sub.id];
      const notesCount = data.notes ? data.notes.length : 0;
      const mcqCount = data.mcqs ? data.mcqs.length : 0;

      const card = document.createElement("article");
      card.className = `subject-card${ready ? "" : " coming-soon"}`;

      const statusHtml = ready
        ? `<span class="status-badge ready">Ready • ${notesCount} Notes / ${mcqCount} MCQs</span>`
        : `<span class="status-badge soon">Coming Soon</span>`;

      const metaHtml = ready
        ? `<div class="subject-meta-row">
             <span>Revised: <strong>${prog.revisedNotes.length}/${notesCount}</strong></span>
             <span>Best Quiz: <strong>${prog.bestScore}/${mcqCount}</strong></span>
           </div>`
        : `<div class="subject-meta-row">
             <span>Is subject ke notes aur MCQs agle update me aayenge.</span>
           </div>`;

      const actionsHtml = ready
        ? `<div class="subject-actions">
             <button class="secondary-btn open-notes-btn" type="button">📖 Short Notes</button>
             <button class="primary-btn open-quiz-btn" type="button">📝 ${mcqCount} MCQ Quiz</button>
           </div>`
        : `<div class="subject-actions">
             <button class="secondary-btn soon-btn" type="button">⏳ Jaldi Aayega</button>
           </div>`;

      const title = sub.name || sub.title || sub.id;
      const icon = sub.icon || sub.emoji || '📘';
      const sem = sub.semesterLabel ? sub.semesterLabel : (sub.semester ? `Semester ${sub.semester}` : '');

      card.innerHTML = `
        <div class="subject-card-head">
          <div class="subject-id-row">
            <div class="subject-emoji-box">${icon}</div>
            <div>
              <h3 class="subject-name">${title}</h3>
              <p class="subject-hindi">${sem}</p>
            </div>
          </div>
          ${statusHtml}
        </div>
        <p class="subject-desc">${sub.description || ''}</p>
        ${metaHtml}
        ${actionsHtml}
      `;

      if (ready) {
        card.querySelector(".open-notes-btn").addEventListener("click", () => {
          selectSubject(sub.id, true);
          switchTab("notesView");
        });
        card.querySelector(".open-quiz-btn").addEventListener("click", () => {
          selectSubject(sub.id, true);
          switchTab("quizView");
        });
      } else {
        card.querySelector(".soon-btn").addEventListener("click", () => {
          showToast(`${title} content jald hi add hoga!`);
        });
      }

      el.subjectsGrid.appendChild(card);
    });
  }

  function renderSubjectPills() {
    const readySubjects = SUBJECTS.filter((s) => s.ready);
    [el.notesSubjectPills, el.quizSubjectPills].forEach((container) => {
      container.innerHTML = "";
      readySubjects.forEach((sub) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `subject-pill-btn${sub.id === state.activeSubjectId ? " active" : ""}`;
        btn.textContent = `${sub.icon || sub.emoji || '📘'} ${sub.name || sub.title}`;
        btn.addEventListener("click", () => {
          selectSubject(sub.id, true);
        });
        container.appendChild(btn);
      });
    });
  }

  // ---------------- NOTES RENDERING ----------------
  function getFilteredNotes() {
    const notes = getSubjectData(state.activeSubjectId).notes;
    const prog = getSubjectProgress(state.activeSubjectId);
    const q = noteSearchQuery.trim().toLowerCase();

    return notes.filter((note) => {
      const isRevised = prog.revisedNotes.includes(note.id);
      const isBookmarked = prog.bookmarkedNotes.includes(note.id);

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
    const allNotes = getSubjectData(state.activeSubjectId).notes;
    const prog = getSubjectProgress(state.activeSubjectId);
    const list = getFilteredNotes();

    el.notesContainer.innerHTML = "";
    el.notesResultCount.textContent = `Showing ${list.length} of ${allNotes.length} topics`;

    if (list.length === 0) {
      el.notesEmptyState.classList.remove("hidden");
      return;
    }
    el.notesEmptyState.classList.add("hidden");

    list.forEach((note) => {
      const isRevised = prog.revisedNotes.includes(note.id);
      const isBookmarked = prog.bookmarkedNotes.includes(note.id);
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

      card.querySelector(".note-header").addEventListener("click", () => {
        if (openNoteIds.has(note.id)) {
          openNoteIds.delete(note.id);
        } else {
          openNoteIds.add(note.id);
        }
        renderNotes();
      });

      card.querySelector(".revise-btn").addEventListener("click", () => {
        toggleNoteRevised(state.activeSubjectId, note.id);
      });

      card.querySelector(".bookmark-btn").addEventListener("click", () => {
        toggleNoteBookmark(state.activeSubjectId, note.id);
      });

      el.notesContainer.appendChild(card);
    });
  }

  function toggleNoteRevised(subjectId, noteId) {
    const prog = getSubjectProgress(subjectId);
    const idx = prog.revisedNotes.indexOf(noteId);
    if (idx === -1) {
      prog.revisedNotes.push(noteId);
      showToast("Topic marked as Revised ✓");
    } else {
      prog.revisedNotes.splice(idx, 1);
      showToast("Removed from Revised");
    }
    saveState();
    updateHeaderStats();
    renderNotes();
  }

  function toggleNoteBookmark(subjectId, noteId) {
    const prog = getSubjectProgress(subjectId);
    const idx = prog.bookmarkedNotes.indexOf(noteId);
    if (idx === -1) {
      prog.bookmarkedNotes.push(noteId);
      showToast("Note saved to Bookmarks ★");
    } else {
      prog.bookmarkedNotes.splice(idx, 1);
      showToast("Note removed from Bookmarks");
    }
    saveState();
    updateHeaderStats();
    renderNotes();
  }

  // ---------------- QUIZ LOGIC ----------------
  function updateQuizIntroMeta() {
    const meta = getSubjectMeta(state.activeSubjectId);
    const mcqs = getSubjectData(state.activeSubjectId).mcqs;
    el.quizSubjectBadge.textContent = `${meta.name || meta.title} • ${mcqs.length} MCQs`;
    el.quizIntroTitle.textContent = `${meta.name || meta.title} Practice Quiz`;
    el.startQuizBtn.textContent = `Start ${mcqs.length} MCQ Quiz →`;
  }

  function startQuiz() {
    const mcqs = getSubjectData(state.activeSubjectId).mcqs;
    if (mcqs.length === 0) {
      showToast("Is subject ke MCQs abhi available nahi hain.");
      return;
    }
    const selectedMode = document.querySelector('input[name="quizMode"]:checked').value;
    quiz = {
      active: true,
      finished: false,
      mode: selectedMode,
      currentIndex: 0,
      answers: {},
      reviewWrongOnly: false
    };
    el.quizSubjectSwitchBar.classList.add("hidden");
    el.quizIntroCard.classList.add("hidden");
    el.quizResultView.classList.add("hidden");
    el.quizRunner.classList.remove("hidden");
    el.exitConfirmBanner.classList.add("hidden");
    renderQuizQuestion();
  }

  function calculateQuizCounts() {
    const mcqs = getSubjectData(state.activeSubjectId).mcqs;
    let correct = 0;
    let wrong = 0;
    let skipped = 0;
    mcqs.forEach((q) => {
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
    const mcqs = getSubjectData(state.activeSubjectId).mcqs;
    el.questionDots.innerHTML = "";
    mcqs.forEach((q, idx) => {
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
    const mcqs = getSubjectData(state.activeSubjectId).mcqs;
    const prog = getSubjectProgress(state.activeSubjectId);
    const q = mcqs[quiz.currentIndex];
    const total = mcqs.length;
    const selected = quiz.answers[q.id];
    const hasAnswered = selected !== undefined;

    el.questionCounter.textContent = `Q ${quiz.currentIndex + 1} / ${total}`;
    el.quizModeBadge.textContent = quiz.mode === "practice" ? "Study Mode" : "Exam Mode";
    el.quizProgressBar.style.width = `${((quiz.currentIndex + 1) / total) * 100}%`;

    const isSaved = prog.bookmarkedMcqs.includes(q.id);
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

    const meta = getSubjectMeta(state.activeSubjectId);
    const mcqs = getSubjectData(state.activeSubjectId).mcqs;
    const prog = getSubjectProgress(state.activeSubjectId);

    const { correct, wrong, skipped } = calculateQuizCounts();
    const total = mcqs.length;
    const percent = Math.round((correct / total) * 100);

    if (correct > prog.bestScore) {
      prog.bestScore = correct;
      saveState();
      updateHeaderStats();
    }

    el.quizRunner.classList.add("hidden");
    el.quizSubjectSwitchBar.classList.remove("hidden");
    el.quizResultView.classList.remove("hidden");

    el.finalScoreNum.textContent = String(correct);
    el.finalTotalNum.textContent = `/${total}`;
    el.finalPercentBadge.textContent = `${percent}%`;
    el.resCorrectCount.textContent = String(correct);
    el.resWrongCount.textContent = String(wrong);
    el.resSkipCount.textContent = String(skipped);

    if (percent >= 80) {
      el.resultBadgeEmoji.textContent = "🏆";
      el.resultHeading.textContent = "Shandaar Performance!";
      el.resultSubtext.textContent = `Aapki ${meta.name || meta.title} preparation bahut strong hai.`;
    } else if (percent >= 50) {
      el.resultBadgeEmoji.textContent = "👍";
      el.resultHeading.textContent = "Acchi Koshish!";
      el.resultSubtext.textContent = "Galat questions ki explanation revise karein aur dobara try karein.";
    } else {
      el.resultBadgeEmoji.textContent = "📚";
      el.resultHeading.textContent = "Revision Zaroori Hai";
      el.resultSubtext.textContent = `Pehle ${meta.name || meta.title} Short Notes padhein, phir quiz dubara attempt karein.`;
    }

    el.reviewWrongBtn.classList.toggle("hidden", wrong === 0);
    quiz.reviewWrongOnly = false;
    el.showAllReviewBtn.classList.add("hidden");
    renderQuizReview();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderQuizReview() {
    const mcqs = getSubjectData(state.activeSubjectId).mcqs;
    const letters = ["A", "B", "C", "D"];
    el.quizReviewList.innerHTML = "";

    const items = mcqs.filter((q) => {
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

  function toggleMcqBookmark(subjectId, mcqId) {
    const prog = getSubjectProgress(subjectId);
    const idx = prog.bookmarkedMcqs.indexOf(mcqId);
    if (idx === -1) {
      prog.bookmarkedMcqs.push(mcqId);
      showToast("Question saved ★");
    } else {
      prog.bookmarkedMcqs.splice(idx, 1);
      showToast("Question removed from Saved");
    }
    saveState();
    updateHeaderStats();

    if (quiz.active && subjectId === state.activeSubjectId) {
      const mcqs = getSubjectData(state.activeSubjectId).mcqs;
      const currentQ = mcqs[quiz.currentIndex];
      if (currentQ && currentQ.id === mcqId) {
        const isSaved = prog.bookmarkedMcqs.includes(mcqId);
        el.bookmarkQuestionBtn.classList.toggle("saved", isSaved);
        el.bookmarkQuestionIcon.textContent = isSaved ? "★" : "☆";
      }
    }
  }

  // ---------------- SAVED VIEW ----------------
  function renderSavedView() {
    const savedNotesEntries = [];
    const savedMcqsEntries = [];

    SUBJECTS.forEach((sub) => {
      const data = getSubjectData(sub.id);
      const prog = getSubjectProgress(sub.id);

      data.notes.forEach((note) => {
        if (prog.bookmarkedNotes.includes(note.id)) {
          savedNotesEntries.push({ sub, note });
        }
      });

      data.mcqs.forEach((mcq) => {
        if (prog.bookmarkedMcqs.includes(mcq.id)) {
          savedMcqsEntries.push({ sub, mcq });
        }
      });
    });

    el.savedNotesList.innerHTML = "";
    if (savedNotesEntries.length === 0) {
      el.savedNotesList.innerHTML = `
        <div class="empty-state">
          <p class="empty-desc">Abhi koi note save nahi kiya gaya hai. Notes me "☆ Save Note" dabayein.</p>
        </div>
      `;
    } else {
      savedNotesEntries.forEach(({ sub, note }) => {
        const div = document.createElement("div");
        div.className = "card";
        div.innerHTML = `
          <span class="saved-subject-tag">${sub.icon || sub.emoji || '📘'} ${sub.name || sub.title}</span>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <strong>${note.emoji} ${note.title}</strong>
            <button class="small-btn remove-note-btn" type="button">Remove</button>
          </div>
          <p class="muted-text" style="margin:6px 0 8px;">⚡ ${note.highYield}</p>
          <button class="text-btn open-in-notes-btn" type="button" style="padding-left:0;">Open Full Note →</button>
        `;
        div.querySelector(".remove-note-btn").addEventListener("click", () => {
          toggleNoteBookmark(sub.id, note.id);
          renderSavedView();
        });
        div.querySelector(".open-in-notes-btn").addEventListener("click", () => {
          selectSubject(sub.id, true);
          openNoteIds.add(note.id);
          currentNoteFilter = "all";
          noteSearchQuery = "";
          el.notesSearch.value = "";
          el.clearSearchBtn.classList.add("hidden");
          el.filterRow.querySelectorAll(".chip").forEach((c) => {
            c.classList.toggle("active", c.dataset.filter === "all");
          });
          switchTab("notesView");
        });
        el.savedNotesList.appendChild(div);
      });
    }

    el.savedMcqsList.innerHTML = "";
    if (savedMcqsEntries.length === 0) {
      el.savedMcqsList.innerHTML = `
        <div class="empty-state">
          <p class="empty-desc">Abhi koi MCQ save nahi kiya gaya hai. Quiz ke dauran "☆ Save" par tap karein.</p>
        </div>
      `;
    } else {
      const letters = ["A", "B", "C", "D"];
      savedMcqsEntries.forEach(({ sub, mcq }) => {
        const div = document.createElement("div");
        div.className = "card";
        div.innerHTML = `
          <span class="saved-subject-tag">${sub.icon || sub.emoji || '📘'} ${sub.name || sub.title}</span>
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
            <strong style="font-size:0.92rem;">Q${mcq.id}. ${mcq.question}</strong>
            <button class="small-btn remove-mcq-btn" type="button">Remove</button>
          </div>
          <p class="muted-text" style="margin:4px 0 8px;">${mcq.hint}</p>
          <div class="review-exp">
            <strong>Answer:</strong> ${letters[mcq.correctIndex]}. ${mcq.options[mcq.correctIndex]}<br/>
            <span>${mcq.explanation}</span>
          </div>
        `;
        div.querySelector(".remove-mcq-btn").addEventListener("click", () => {
          toggleMcqBookmark(sub.id, mcq.id);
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

  el.notesBackHomeBtn.addEventListener("click", () => switchTab("homeView"));
  el.quizBackHomeBtn.addEventListener("click", () => switchTab("homeView"));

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
    const notes = getSubjectData(state.activeSubjectId).notes;
    allExpanded = !allExpanded;
    if (allExpanded) {
      notes.forEach((n) => openNoteIds.add(n.id));
      el.toggleExpandAllBtn.textContent = "Collapse All";
    } else {
      openNoteIds.clear();
      el.toggleExpandAllBtn.textContent = "Expand All";
    }
    renderNotes();
  });

  el.startQuizBtn.addEventListener("click", startQuiz);

  el.bookmarkQuestionBtn.addEventListener("click", () => {
    const mcqs = getSubjectData(state.activeSubjectId).mcqs;
    const currentQ = mcqs[quiz.currentIndex];
    if (currentQ) toggleMcqBookmark(state.activeSubjectId, currentQ.id);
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
    el.quizSubjectSwitchBar.classList.remove("hidden");
  });

  el.prevQBtn.addEventListener("click", () => {
    if (quiz.currentIndex > 0) {
      quiz.currentIndex--;
      renderQuizQuestion();
    }
  });

  el.nextQBtn.addEventListener("click", () => {
    const mcqs = getSubjectData(state.activeSubjectId).mcqs;
    if (quiz.currentIndex < mcqs.length - 1) {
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
    const keepSub = state.activeSubjectId;
    state = createDefaultState();
    state.darkMode = keepDark;
    state.activeSubjectId = keepSub;
    saveState();
    el.resetConfirmBanner.classList.add("hidden");
    updateHeaderStats();
    renderHomeView();
    renderNotes();
    renderSavedView();
    showToast("All progress reset");
  });

  // Semester filters (home)
  document.querySelectorAll('#semesterFilters .chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentSemesterFilter = btn.dataset.sem || 'all';
      renderHomeView();
    });
  });

  // Init
  applyTheme();
  openFirstNoteForActiveSubject();
  renderHomeView();
  renderSubjectPills();
  updateQuizIntroMeta();
  renderNotes();
  updateHeaderStats();
})();
