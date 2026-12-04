import { ChessEngine } from './chess-engine.js';
import { ChessBoard } from './board.js';
import { AudioCoach } from './audio.js';
import { ProfileStore, getInitials } from './profiles.js';
import { ENDGAME_CHAPTERS_1_5 } from './data/endgame-chapters-1-5.js';
import { ENDGAME_CHAPTERS_6_10 } from './data/endgame-chapters-6-10.js';
import { MIDDLEGAME_CHAPTERS_1_5 } from './data/middlegame-chapters-1-5.js';
import { MIDDLEGAME_CHAPTERS_6_10 } from './data/middlegame-chapters-6-10.js';
import { OPENINGS_CHAPTERS_1_5 } from './data/openings-chapters-1-5.js';
import { OPENINGS_CHAPTERS_6_10 } from './data/openings-chapters-6-10.js';

const ENDGAME_CHAPTERS = [...ENDGAME_CHAPTERS_1_5, ...ENDGAME_CHAPTERS_6_10];
const MIDDLEGAME_CHAPTERS = [...MIDDLEGAME_CHAPTERS_1_5, ...MIDDLEGAME_CHAPTERS_6_10];
const OPENINGS_CHAPTERS = [...OPENINGS_CHAPTERS_1_5, ...OPENINGS_CHAPTERS_6_10];
const ALL_CHAPTERS = [...ENDGAME_CHAPTERS, ...MIDDLEGAME_CHAPTERS, ...OPENINGS_CHAPTERS];
const TOTAL_ALL_EXERCISES = ALL_CHAPTERS.reduce((sum, c) => sum + c.exercises.length, 0);

const SECTIONS = {
  endgame: {
    id: 'endgame',
    label: 'Endgame Tutorial',
    progressLabel: 'Endgame Mastery',
    chapters: ENDGAME_CHAPTERS,
    listElId: 'endgame-chapter-list',
  },
  middlegame: {
    id: 'middlegame',
    label: 'Middlegame Strategies',
    progressLabel: 'Middlegame Mastery',
    chapters: MIDDLEGAME_CHAPTERS,
    listElId: 'middlegame-chapter-list',
  },
  openings: {
    id: 'openings',
    label: 'Opening Theories',
    progressLabel: 'Opening Mastery',
    chapters: OPENINGS_CHAPTERS,
    listElId: 'openings-chapter-list',
  },
};

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

class ChessTutorialApp {
  constructor() {
    this.profileStore = new ProfileStore(() => this.getDefaultPosition());
    this.resumeBannerMessage = null;

    const defaults = this.getDefaultPosition();
    this.activeSection = defaults.section; // 'endgame' | 'middlegame' | 'openings'
    this.activeChapterBySection = { ...defaults.chapterBySection };
    this.activeChapterId = defaults.chapterId;
    this.activeStage = defaults.stage; // 'principles' | 'examples' | 'exercises'
    this.activeExampleIndex = defaults.exampleIndex;
    this.exampleStepIndex = defaults.exampleStepIndex;
    this.exampleAutoPlaying = false;
    this.activeExerciseIndex = defaults.exerciseIndex;

    this.solvedExercises = new Set();

    // Exercise live state
    this.exEngine = null;
    this.exStepIndex = 0;
    this.exSolvedNow = false;
    this.exHintLevel = 0;
    this.exFeed = [];
    this.exLastMove = null;
    this.exHighlights = [];
    this.exArrows = [];
    this.exLocked = false;

    this.board = null;

    this.mainEl = document.getElementById('main-content');
    this.progressLabelEl = document.getElementById('overall-progress-label');
    this.progressTextEl = document.getElementById('overall-progress-text');
    this.progressFillEl = document.getElementById('overall-progress-fill');

    // Audio Coach (Web Speech API + Web Audio SFX)
    this.audio = new AudioCoach(() => this.syncAudioUI());

    // AI Coach Drawer state
    this.coachSessionId = `session-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    this.coachBusy = false;

    this.bindSidebarEvents();
    this.bindAudioEvents();
    this.bindProfileEvents();
    this.bindCoachEvents();
    this.syncAudioUI();

    const activeProfile = this.profileStore.getActiveProfile();
    if (activeProfile) {
      this.applyProfile(activeProfile, { showResumeBanner: true });
    } else {
      this.renderProfileBar();
      this.renderSidebar();
      this.renderMain();
      this.openProfileModal({ required: true });
    }
  }

  getDefaultPosition() {
    return {
      section: 'endgame',
      chapterId: ENDGAME_CHAPTERS[0].id,
      chapterBySection: {
        endgame: ENDGAME_CHAPTERS[0].id,
        middlegame: MIDDLEGAME_CHAPTERS[0].id,
        openings: OPENINGS_CHAPTERS[0].id,
      },
      stage: 'principles',
      exampleIndex: 0,
      exampleStepIndex: 0,
      exerciseIndex: 0,
    };
  }

  getCurrentPosition() {
    return {
      section: this.activeSection,
      chapterId: this.activeChapterId,
      chapterBySection: { ...this.activeChapterBySection },
      stage: this.activeStage,
      exampleIndex: this.activeExampleIndex,
      exampleStepIndex: this.exampleStepIndex,
      exerciseIndex: this.activeExerciseIndex,
    };
  }

  saveProfileState() {
    this.profileStore.updateActiveProfile({
      solvedExercises: this.solvedExercises,
      lastPosition: this.getCurrentPosition(),
    });
    this.renderProfileBar();
  }

  describePosition(pos) {
    if (!pos) return 'Endgame Ch. 1 · Principles';
    const sec = SECTIONS[pos.section] || SECTIONS.endgame;
    const ch = sec.chapters.find((c) => c.id === pos.chapterId) || sec.chapters[0];
    const secShort =
      pos.section === 'middlegame'
        ? 'Middlegame'
        : pos.section === 'openings'
        ? 'Openings'
        : 'Endgame';
    let stageLabel = 'Principles';
    if (pos.stage === 'examples') {
      stageLabel = `Example (Step ${(pos.exampleStepIndex || 0) + 1})`;
    } else if (pos.stage === 'exercises') {
      stageLabel = `Exercise ${(pos.exerciseIndex || 0) + 1}`;
    }
    return `${secShort} Ch. ${ch.number} · ${stageLabel}`;
  }

  hasSavedProgress(profile) {
    if (!profile) return false;
    if ((profile.solvedExercises || []).length > 0) return true;
    const pos = profile.lastPosition;
    if (!pos) return false;
    const def = this.getDefaultPosition();
    return (
      pos.section !== def.section ||
      pos.chapterId !== def.chapterId ||
      pos.stage !== def.stage ||
      (pos.exampleStepIndex || 0) > 0 ||
      (pos.exerciseIndex || 0) > 0
    );
  }

  applyProfile(profile, { showResumeBanner = false } = {}) {
    this.stopAllAudio();
    const def = this.getDefaultPosition();
    const pos = profile.lastPosition || def;

    const validSection = pos.section === 'openings' || SECTIONS[pos.section] ? pos.section : def.section;
    this.activeSection = validSection;
    this.activeChapterBySection = {
      ...def.chapterBySection,
      ...(pos.chapterBySection || {}),
    };

    if (SECTIONS[validSection]) {
      const sec = SECTIONS[validSection];
      const matchedCh = sec.chapters.find((c) => c.id === pos.chapterId) || sec.chapters[0];
      this.activeChapterId = matchedCh.id;
      this.activeChapterBySection[validSection] = matchedCh.id;

      const validStage = ['principles', 'examples', 'exercises'].includes(pos.stage)
        ? pos.stage
        : 'principles';
      this.activeStage = validStage;

      const exCount = matchedCh.examples.length;
      this.activeExampleIndex = Math.max(0, Math.min(pos.exampleIndex || 0, Math.max(0, exCount - 1)));
      const currentExample = matchedCh.examples[this.activeExampleIndex] || matchedCh.examples[0];
      const stepCount = currentExample ? currentExample.steps.length : 1;
      this.exampleStepIndex = Math.max(0, Math.min(pos.exampleStepIndex || 0, Math.max(0, stepCount - 1)));

      const exerciseCount = matchedCh.exercises.length;
      this.activeExerciseIndex = Math.max(0, Math.min(pos.exerciseIndex || 0, Math.max(0, exerciseCount - 1)));
    } else {
      this.activeChapterId = def.chapterId;
      this.activeStage = 'principles';
      this.activeExampleIndex = 0;
      this.exampleStepIndex = 0;
      this.activeExerciseIndex = 0;
    }

    this.solvedExercises = new Set(profile.solvedExercises || []);
    this.exEngine = null;

    if (showResumeBanner && this.hasSavedProgress(profile)) {
      this.resumeBannerMessage = {
        name: profile.name,
        positionText: this.describePosition(this.getCurrentPosition()),
      };
    } else {
      this.resumeBannerMessage = null;
    }

    document.querySelectorAll('.nav-section').forEach((sec) => {
      sec.classList.toggle('active', sec.dataset.section === this.activeSection);
    });

    this.renderProfileBar();
    this.renderSidebar();
    this.renderMain();
  }

  renderProfileBar() {
    const profile = this.profileStore.getActiveProfile();
    const avatarEl = document.getElementById('profile-avatar');
    const nameEl = document.getElementById('profile-name');
    const subEl = document.getElementById('profile-sub');
    if (!avatarEl || !nameEl || !subEl) return;

    if (profile) {
      avatarEl.textContent = getInitials(profile.name);
      nameEl.textContent = profile.name;
      nameEl.title = profile.name;
      subEl.textContent = `${this.solvedExercises.size} / ${TOTAL_ALL_EXERCISES} solved`;
    } else {
      avatarEl.textContent = '?';
      nameEl.textContent = 'Guest';
      subEl.textContent = 'No profile selected';
    }
  }

  bindProfileEvents() {
    const switchBtn = document.getElementById('switch-profile-btn');
    const modal = document.getElementById('profile-modal');
    const closeBtn = document.getElementById('profile-modal-close-btn');
    const form = document.getElementById('profile-form');
    const input = document.getElementById('profile-name-input');

    if (switchBtn) {
      switchBtn.addEventListener('click', () => {
        this.openProfileModal({ required: !this.profileStore.getActiveProfile() });
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        if (this.profileStore.getActiveProfile()) {
          this.closeProfileModal();
        }
      });
    }

    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal && this.profileStore.getActiveProfile()) {
          this.closeProfileModal();
        }
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
        if (this.profileStore.getActiveProfile()) {
          this.closeProfileModal();
        }
      }
    });

    if (form && input) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = input.value.trim();
        if (!name) {
          input.focus();
          return;
        }
        const res = this.profileStore.createOrSelectProfile(name);
        if (!res) return;
        this.closeProfileModal();
        this.applyProfile(res.profile, { showResumeBanner: res.isReturning });
      });
    }
  }

  openProfileModal({ required = false } = {}) {
    const modal = document.getElementById('profile-modal');
    const titleEl = document.getElementById('profile-modal-title');
    const closeBtn = document.getElementById('profile-modal-close-btn');
    const input = document.getElementById('profile-name-input');
    const savedSection = document.getElementById('saved-profiles-section');
    const savedList = document.getElementById('saved-profiles-list');
    if (!modal) return;

    const activeProfile = this.profileStore.getActiveProfile();
    const profiles = this.profileStore.listProfiles();

    if (titleEl) {
      titleEl.textContent = activeProfile ? 'Switch Learner Profile' : 'Welcome to Chess Mastery';
    }
    if (closeBtn) {
      closeBtn.classList.toggle('hidden', required || !activeProfile);
    }
    if (input) {
      input.value = '';
    }

    if (savedSection && savedList) {
      if (profiles.length > 0) {
        savedSection.classList.remove('hidden');
        savedList.innerHTML = profiles
          .map((p) => {
            const isCurrent = activeProfile && activeProfile.id === p.id;
            const solvedCount = (p.solvedExercises || []).length;
            const posText = this.describePosition(p.lastPosition);
            return `
              <div class="saved-profile-row">
                <button type="button" class="saved-profile-btn ${isCurrent ? 'active' : ''}" data-profile-id="${escapeHtml(p.id)}">
                  <span class="saved-profile-left">
                    <span class="profile-avatar" aria-hidden="true">${escapeHtml(getInitials(p.name))}</span>
                    <span>
                      <div class="saved-profile-name">${escapeHtml(p.name)}${isCurrent ? ' (Active)' : ''}</div>
                      <div class="saved-profile-pos">${escapeHtml(posText)}</div>
                    </span>
                  </span>
                  <span class="saved-profile-score">${solvedCount}/${TOTAL_ALL_EXERCISES}</span>
                </button>
                <button type="button" class="saved-profile-delete" data-delete-profile-id="${escapeHtml(p.id)}" title="Delete profile">✕</button>
              </div>
            `;
          })
          .join('');

        savedList.querySelectorAll('[data-profile-id]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const id = btn.dataset.profileId;
            const selected = this.profileStore.selectProfileById(id);
            if (!selected) return;
            this.closeProfileModal();
            this.applyProfile(selected, { showResumeBanner: true });
          });
        });

        savedList.querySelectorAll('[data-delete-profile-id]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const id = btn.dataset.deleteProfileId;
            const target = this.profileStore.profiles[id];
            if (!target) return;
            if (confirm(`Delete saved profile "${target.name}" and its progress?`)) {
              this.profileStore.deleteProfile(id);
              const stillActive = this.profileStore.getActiveProfile();
              this.renderProfileBar();
              this.openProfileModal({ required: !stillActive });
            }
          });
        });
      } else {
        savedSection.classList.add('hidden');
        savedList.innerHTML = '';
      }
    }

    modal.classList.remove('hidden');
    setTimeout(() => {
      if (input) input.focus();
    }, 30);
  }

  closeProfileModal() {
    const modal = document.getElementById('profile-modal');
    if (modal) modal.classList.add('hidden');
  }

  getActiveSectionConfig() {
    return SECTIONS[this.activeSection] || SECTIONS.endgame;
  }

  getChapter() {
    const sec = this.getActiveSectionConfig();
    return sec.chapters.find((c) => c.id === this.activeChapterId) || sec.chapters[0];
  }

  stopAllAudio() {
    this.exampleAutoPlaying = false;
    this.audio.stop();
  }

  bindAudioEvents() {
    const autoReadToggle = document.getElementById('audio-autoread-toggle');
    const sfxToggle = document.getElementById('audio-sfx-toggle');
    const rateSelect = document.getElementById('audio-rate-select');
    const voiceSelect = document.getElementById('audio-voice-select');
    const pauseBtn = document.getElementById('audio-pause-btn');
    const stopBtn = document.getElementById('audio-stop-btn');

    if (autoReadToggle) {
      autoReadToggle.checked = this.audio.prefs.autoRead;
      autoReadToggle.addEventListener('change', (e) => {
        this.audio.setAutoRead(e.target.checked);
      });
    }
    if (sfxToggle) {
      sfxToggle.checked = this.audio.prefs.sfx;
      sfxToggle.addEventListener('change', (e) => {
        this.audio.setSfx(e.target.checked);
      });
    }
    if (rateSelect) {
      rateSelect.value = String(this.audio.prefs.rate);
      rateSelect.addEventListener('change', (e) => {
        this.audio.setRate(e.target.value);
      });
    }
    if (voiceSelect) {
      voiceSelect.addEventListener('change', (e) => {
        this.audio.setVoice(e.target.value);
      });
    }
    if (pauseBtn) {
      pauseBtn.addEventListener('click', () => {
        this.audio.pauseOrResume();
      });
    }
    if (stopBtn) {
      stopBtn.addEventListener('click', () => {
        this.stopAllAudio();
        if (this.activeStage === 'examples') {
          const stageBody = document.getElementById('stage-body');
          if (stageBody) this.renderExamplesStage(stageBody, this.getChapter());
        }
      });
    }
  }

  syncAudioUI() {
    const indicator = document.getElementById('speaking-indicator');
    const playbackBar = document.getElementById('audio-playback-bar');
    const pauseBtn = document.getElementById('audio-pause-btn');
    const voiceSelect = document.getElementById('audio-voice-select');

    if (indicator) {
      indicator.classList.toggle('hidden', !this.audio.isSpeaking);
    }
    if (playbackBar) {
      playbackBar.classList.toggle('hidden', !this.audio.isSpeaking);
    }
    if (pauseBtn) {
      pauseBtn.textContent = this.audio.isPaused ? '▶ Resume' : '⏸ Pause';
    }

    // Populate voices once loaded
    if (voiceSelect && this.audio.voices.length > 0 && voiceSelect.options.length <= 1) {
      voiceSelect.innerHTML = this.audio.voices
        .map(
          (v) =>
            `<option value="${v.name.replace(/"/g, '&quot;')}" ${
              v.name === this.audio.prefs.voiceName ? 'selected' : ''
            }>${v.name.replace(/Microsoft |Google /g, '')}</option>`
        )
        .join('');
    }

    // Update active state on any visible listen buttons
    document.querySelectorAll('[data-listen-id]').forEach((btn) => {
      const isThis = this.audio.isSpeaking && this.audio.currentId === btn.dataset.listenId;
      btn.classList.toggle('speaking', isThis);
    });
  }

  bindSidebarEvents() {
    document.querySelectorAll('[data-section-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.stopAllAudio();
        const nextSection = btn.dataset.sectionBtn;
        this.activeSection = nextSection;
        if (SECTIONS[nextSection]) {
          this.activeChapterId = this.activeChapterBySection[nextSection] || SECTIONS[nextSection].chapters[0].id;
          this.activeStage = 'principles';
          this.activeExampleIndex = 0;
          this.exampleStepIndex = 0;
          this.activeExerciseIndex = 0;
          this.exEngine = null;
        }
        document.querySelectorAll('.nav-section').forEach((sec) => {
          sec.classList.toggle('active', sec.dataset.section === this.activeSection);
        });
        this.saveProfileState();
        this.renderSidebar();
        this.renderMain();
      });
    });

    document.getElementById('reset-progress-btn').addEventListener('click', () => {
      const profile = this.profileStore.getActiveProfile();
      const label = profile ? ` for "${profile.name}"` : '';
      if (confirm(`Reset all saved exercise progress${label}?`)) {
        this.stopAllAudio();
        this.solvedExercises.clear();
        this.profileStore.resetActiveProfile();
        const updated = this.profileStore.getActiveProfile();
        if (updated) {
          this.applyProfile(updated, { showResumeBanner: false });
        } else {
          this.renderSidebar();
          this.renderMain();
        }
      }
    });
  }

  renderSidebar() {
    const activeSec = SECTIONS[this.activeSection];
    let progressLabel = 'Overall Mastery';
    let progressChapters = [...ENDGAME_CHAPTERS, ...MIDDLEGAME_CHAPTERS];
    if (activeSec) {
      progressLabel = activeSec.progressLabel;
      progressChapters = activeSec.chapters;
    }

    const totalExercises = progressChapters.reduce((sum, c) => sum + c.exercises.length, 0);
    const solvedCount = progressChapters.reduce(
      (sum, c) => sum + c.exercises.filter((ex) => this.solvedExercises.has(ex.id)).length,
      0
    );
    const pct = totalExercises > 0 ? Math.round((solvedCount / totalExercises) * 100) : 0;

    if (this.progressLabelEl) this.progressLabelEl.textContent = progressLabel;
    this.progressTextEl.textContent = `${solvedCount} / ${totalExercises}`;
    this.progressFillEl.style.width = `${pct}%`;

    Object.values(SECTIONS).forEach((sec) => {
      const listEl = document.getElementById(sec.listElId);
      if (!listEl) return;

      listEl.innerHTML = sec.chapters
        .map((ch) => {
          const chSolved = ch.exercises.filter((ex) => this.solvedExercises.has(ex.id)).length;
          const isComplete = chSolved === ch.exercises.length;
          const isActive = this.activeSection === sec.id && this.activeChapterId === ch.id;
          return `
            <li>
              <button class="chapter-item-btn ${isActive ? 'active' : ''}" data-section-id="${sec.id}" data-chapter-id="${ch.id}">
                <span class="chapter-item-title">
                  <span class="chapter-num">${ch.number}</span>
                  <span class="chapter-name-text" title="${ch.title}">${ch.title}</span>
                </span>
                <span class="chapter-score ${isComplete ? 'complete' : ''}">
                  ${isComplete ? '✓' : `${chSolved}/${ch.exercises.length}`}
                </span>
              </button>
            </li>
          `;
        })
        .join('');

      listEl.querySelectorAll('[data-chapter-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.stopAllAudio();
          const secId = btn.dataset.sectionId;
          const chId = btn.dataset.chapterId;
          this.activeSection = secId;
          this.activeChapterId = chId;
          this.activeChapterBySection[secId] = chId;
          this.activeStage = 'principles';
          this.activeExampleIndex = 0;
          this.exampleStepIndex = 0;
          this.activeExerciseIndex = 0;
          this.exEngine = null;

          document.querySelectorAll('.nav-section').forEach((navSec) => {
            navSec.classList.toggle('active', navSec.dataset.section === secId);
          });
          this.saveProfileState();
          this.renderSidebar();
          this.renderMain();
        });
      });
    });
  }

  renderResumeBannerHtml() {
    if (!this.resumeBannerMessage) return '';
    return `
      <div class="resume-banner" id="resume-banner">
        <span>
          Welcome back, <strong>${escapeHtml(this.resumeBannerMessage.name)}</strong>!
          Resumed at <strong>${escapeHtml(this.resumeBannerMessage.positionText)}</strong>.
        </span>
        <button class="resume-banner-dismiss" id="resume-banner-dismiss" aria-label="Dismiss">✕</button>
      </div>
    `;
  }

  bindResumeBannerDismiss() {
    const dismissBtn = document.getElementById('resume-banner-dismiss');
    if (dismissBtn) {
      dismissBtn.addEventListener('click', () => {
        this.resumeBannerMessage = null;
        const banner = document.getElementById('resume-banner');
        if (banner) banner.remove();
      });
    }
  }

  renderMain() {
    const sec = this.getActiveSectionConfig();
    const ch = this.getChapter();
    const chSolved = ch.exercises.filter((ex) => this.solvedExercises.has(ex.id)).length;

    this.mainEl.innerHTML = `
      ${this.renderResumeBannerHtml()}
      <header class="chapter-header">
        <div>
          <div class="chapter-kicker">
            <span>${sec.label} · Chapter ${ch.number} of ${sec.chapters.length}</span>
            <span class="diff-pill diff-${ch.difficulty}">${ch.difficulty}</span>
          </div>
          <h1>${ch.title}</h1>
          <p class="chapter-subtitle">${ch.subtitle}</p>
        </div>
        <div class="turn-pill">
          <span>Mastered: <strong>${chSolved} / ${ch.exercises.length}</strong></span>
        </div>
      </header>

      <div class="stage-tabs" role="tablist">
        <button class="stage-tab ${this.activeStage === 'principles' ? 'active' : ''}" data-stage="principles">
          <span class="stage-num">1</span>
          <span>Principles &amp; Thought Process</span>
        </button>
        <button class="stage-tab ${this.activeStage === 'examples' ? 'active' : ''}" data-stage="examples">
          <span class="stage-num">2</span>
          <span>Worked Examples (${ch.examples.length})</span>
        </button>
        <button class="stage-tab ${this.activeStage === 'exercises' ? 'active' : ''}" data-stage="exercises">
          <span class="stage-num">3</span>
          <span>Practice Exercises (${chSolved}/${ch.exercises.length})</span>
        </button>
      </div>

      <div id="stage-body"></div>
    `;

    this.bindResumeBannerDismiss();

    this.mainEl.querySelectorAll('[data-stage]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.stopAllAudio();
        this.activeStage = btn.dataset.stage;
        if (this.activeStage === 'examples') {
          this.exampleStepIndex = 0;
        }
        if (this.activeStage === 'exercises') {
          this.initExerciseState(this.activeExerciseIndex);
        }
        this.saveProfileState();
        this.renderMain();
      });
    });

    const stageBody = document.getElementById('stage-body');
    if (this.activeStage === 'principles') {
      this.renderPrinciplesStage(stageBody, ch);
    } else if (this.activeStage === 'examples') {
      this.renderExamplesStage(stageBody, ch);
    } else {
      if (!this.exEngine) this.initExerciseState(this.activeExerciseIndex);
      this.renderExercisesStage(stageBody, ch);
    }
  }

  renderComingSoon(icon, title, desc, topics) {
    this.mainEl.innerHTML = `
      <div class="card coming-soon-card">
        <div class="coming-soon-icon">${icon}</div>
        <h1>${title}</h1>
        <p>${desc}</p>
        <ul class="roadmap-list">
          ${topics.map((t) => `<li>• ${t}</li>`).join('')}
        </ul>
        <button class="btn btn-primary" id="back-to-endgame-btn">
          ← Back to Endgame Tutorial
        </button>
      </div>
    `;
    document.getElementById('back-to-endgame-btn').addEventListener('click', () => {
      this.activeSection = 'endgame';
      document.querySelectorAll('.nav-section').forEach((sec) => {
        sec.classList.toggle('active', sec.dataset.section === 'endgame');
      });
      this.saveProfileState();
      this.renderSidebar();
      this.renderMain();
    });
  }

  // =========================================================================
  // STAGE 1: PRINCIPLES & THOUGHT PROCESS
  // =========================================================================
  renderPrinciplesStage(container, ch) {
    container.innerHTML = `
      <div class="principles-audio-banner">
        <div class="principles-audio-banner-text">
          <strong>Prefer to listen?</strong>
          <span>Hear the full chapter principles, thought process, and common mistakes read aloud.</span>
        </div>
        <div class="btn-row">
          <button class="btn btn-primary btn-sm" id="listen-full-chapter-btn" data-listen-id="full-chapter">
            🔊 Listen to Full Chapter
          </button>
        </div>
      </div>

      <div class="principles-grid">
        ${ch.principles
          .map(
            (p, idx) => `
          <div class="card principle-card">
            <div class="card-header-row">
              <h3>${p.title}</h3>
              <button class="listen-btn" data-principle-idx="${idx}" data-listen-id="principle-${idx}" title="Listen to this principle">
                🔊 Listen
              </button>
            </div>
            <p>${p.explanation}</p>
            <div class="takeaway-box">
              <strong>Key Rule:</strong> ${p.keyTakeaway}
            </div>
          </div>
        `
          )
          .join('')}
      </div>

      <div class="two-col">
        <div class="card">
          <div class="card-header-row">
            <h3>How to Think at the Board</h3>
            <button class="listen-btn" id="listen-thought-btn" data-listen-id="thought-process" title="Listen to the thought process">
              🔊 Listen
            </button>
          </div>
          <ol class="checklist">
            ${ch.thoughtProcess
              .map(
                (step, i) => `
              <li>
                <span class="step-badge">${i + 1}</span>
                <span>${step}</span>
              </li>
            `
              )
              .join('')}
          </ol>
        </div>

        <div class="card">
          <div class="card-header-row">
            <h3>Common Mistakes to Avoid</h3>
            <button class="listen-btn" id="listen-mistakes-btn" data-listen-id="common-mistakes" title="Listen to common mistakes">
              🔊 Listen
            </button>
          </div>
          <ul class="mistake-list">
            ${ch.commonMistakes
              .map(
                (m) => `
              <li>
                <span class="mistake-icon">✕</span>
                <span>${m}</span>
              </li>
            `
              )
              .join('')}
          </ul>
        </div>
      </div>

      <div class="btn-row">
        <button class="btn btn-primary" id="go-examples-btn">
          Continue to Worked Examples →
        </button>
        <button class="btn btn-secondary" id="go-exercises-btn">
          Jump Straight to Practice Exercises
        </button>
      </div>
    `;

    // Full chapter audio narration
    document.getElementById('listen-full-chapter-btn').addEventListener('click', () => {
      if (this.audio.isSpeaking && this.audio.currentId === 'full-chapter') {
        this.audio.stop();
        return;
      }
      const chunks = [
        `Chapter ${ch.number}: ${ch.title}. ${ch.subtitle}`,
        ...ch.principles.map(
          (p, i) => `Principle ${i + 1}: ${p.title}. ${p.explanation} Key rule: ${p.keyTakeaway}`
        ),
        `How to think at the board. ` +
          ch.thoughtProcess.map((s, i) => `Step ${i + 1}: ${s}`).join(' '),
        `Common mistakes to avoid. ` + ch.commonMistakes.join(' '),
      ];
      this.audio.speakSequence(chunks, { id: 'full-chapter' });
    });

    // Individual principle listen buttons
    container.querySelectorAll('[data-principle-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.principleIdx, 10);
        const listenId = `principle-${idx}`;
        if (this.audio.isSpeaking && this.audio.currentId === listenId) {
          this.audio.stop();
          return;
        }
        const p = ch.principles[idx];
        this.audio.speak(`${p.title}. ${p.explanation} Key rule: ${p.keyTakeaway}`, { id: listenId });
      });
    });

    document.getElementById('listen-thought-btn').addEventListener('click', () => {
      if (this.audio.isSpeaking && this.audio.currentId === 'thought-process') {
        this.audio.stop();
        return;
      }
      const text =
        'How to think at the board. ' +
        ch.thoughtProcess.map((s, i) => `Step ${i + 1}: ${s}`).join(' ');
      this.audio.speak(text, { id: 'thought-process' });
    });

    document.getElementById('listen-mistakes-btn').addEventListener('click', () => {
      if (this.audio.isSpeaking && this.audio.currentId === 'common-mistakes') {
        this.audio.stop();
        return;
      }
      const text = 'Common mistakes to avoid. ' + ch.commonMistakes.join(' ');
      this.audio.speak(text, { id: 'common-mistakes' });
    });

    document.getElementById('go-examples-btn').addEventListener('click', () => {
      this.stopAllAudio();
      this.activeStage = 'examples';
      this.exampleStepIndex = 0;
      this.saveProfileState();
      this.renderMain();
    });
    document.getElementById('go-exercises-btn').addEventListener('click', () => {
      this.stopAllAudio();
      this.activeStage = 'exercises';
      this.activeExerciseIndex = 0;
      this.initExerciseState(0);
      this.saveProfileState();
      this.renderMain();
    });

    this.syncAudioUI();
  }

  // =========================================================================
  // STAGE 2: WORKED EXAMPLES
  // =========================================================================
  renderExamplesStage(container, ch, { speakCurrent = false } = {}) {
    const example = ch.examples[this.activeExampleIndex] || ch.examples[0];
    const engine = new ChessEngine(example.fen);
    let lastMove = null;
    const stepLabels = ['Start'];

    for (let i = 1; i <= this.exampleStepIndex && i < example.steps.length; i++) {
      const rec = engine.moveUci(example.steps[i].move);
      if (rec) lastMove = { from: rec.from, to: rec.to };
    }

    const labelEngine = new ChessEngine(example.fen);
    for (let i = 1; i < example.steps.length; i++) {
      const rec = labelEngine.moveUci(example.steps[i].move);
      stepLabels.push(rec ? rec.san : example.steps[i].move);
    }

    const currentStep = example.steps[this.exampleStepIndex];
    const isLast = this.exampleStepIndex >= example.steps.length - 1;

    container.innerHTML = `
      <div class="study-layout">
        <div class="board-column">
          <div class="board-toolbar">
            <div class="turn-pill">
              <span class="turn-dot ${engine.turn === 'w' ? 'white' : 'black'}"></span>
              <span>${engine.turn === 'w' ? 'White' : 'Black'} to move</span>
            </div>
            <button class="btn btn-ghost btn-sm" id="ex-flip-btn">Flip Board</button>
          </div>
          <div id="example-board-mount"></div>
          <div class="btn-row">
            <button class="btn btn-secondary" id="ex-prev-btn" ${this.exampleStepIndex === 0 ? 'disabled' : ''}>
              ← Prev
            </button>
            <button class="btn btn-primary" id="ex-next-btn" ${isLast ? 'disabled' : ''}>
              Next Move →
            </button>
            <button class="btn ${this.exampleAutoPlaying ? 'btn-secondary' : 'btn-success'}" id="ex-autoplay-btn">
              ${this.exampleAutoPlaying ? '⏹ Stop Auto-Play' : '▶ Auto-Play with Audio'}
            </button>
            <button class="btn btn-ghost" id="ex-reset-btn">Reset</button>
          </div>
        </div>

        <div class="coach-panel">
          <div class="card">
            <div class="exercise-meta-header">
              <h2>${example.title}</h2>
              <span class="goal-badge">Step ${this.exampleStepIndex + 1} / ${example.steps.length}</span>
            </div>
            <p class="chapter-subtitle" style="margin-top:6px;">${example.summary}</p>

            <div class="example-steps-bar">
              ${stepLabels
                .map(
                  (lbl, idx) => `
                <button class="step-pill ${idx === this.exampleStepIndex ? 'active' : ''}" data-step-idx="${idx}">
                  ${lbl}
                </button>
              `
                )
                .join('')}
            </div>

            <div class="comment-entry reply" style="margin-top:14px;">
              <div class="comment-label-row">
                <div class="comment-label">Coach Commentary</div>
                <button class="listen-btn" id="ex-listen-step-btn" data-listen-id="example-step">
                  🔊 Listen
                </button>
              </div>
              <div>${currentStep.commentary}</div>
            </div>
          </div>

          <div class="btn-row">
            <button class="btn btn-success" id="start-practice-btn">
              Start Practice Exercises (${ch.exercises.length}) →
            </button>
          </div>
        </div>
      </div>
    `;

    const boardMount = document.getElementById('example-board-mount');
    this.board = new ChessBoard(boardMount, { interactive: false, orientation: example.orientation || 'w' });
    this.board.setState({
      engine,
      interactive: false,
      orientation: example.orientation || 'w',
      lastMove,
      highlights: currentStep.highlights || [],
      arrows: currentStep.arrows || [],
    });

    document.getElementById('ex-listen-step-btn').addEventListener('click', () => {
      if (this.audio.isSpeaking && this.audio.currentId === 'example-step') {
        this.stopAllAudio();
        return;
      }
      this.audio.speak(currentStep.commentary, { id: 'example-step' });
    });

    document.getElementById('ex-prev-btn').addEventListener('click', () => {
      this.exampleAutoPlaying = false;
      if (this.exampleStepIndex > 0) {
        this.exampleStepIndex--;
        this.saveProfileState();
        this.audio.playMove();
        this.renderExamplesStage(container, ch, { speakCurrent: this.audio.prefs.autoRead });
      }
    });

    document.getElementById('ex-next-btn').addEventListener('click', () => {
      this.exampleAutoPlaying = false;
      if (this.exampleStepIndex < example.steps.length - 1) {
        this.exampleStepIndex++;
        this.saveProfileState();
        this.audio.playMove();
        this.renderExamplesStage(container, ch, { speakCurrent: this.audio.prefs.autoRead });
      }
    });

    document.getElementById('ex-autoplay-btn').addEventListener('click', () => {
      if (this.exampleAutoPlaying) {
        this.stopAllAudio();
        this.renderExamplesStage(container, ch);
      } else {
        if (this.exampleStepIndex >= example.steps.length - 1) {
          this.exampleStepIndex = 0;
          this.saveProfileState();
        }
        this.exampleAutoPlaying = true;
        this.runExampleAutoPlay(container, ch);
      }
    });

    document.getElementById('ex-reset-btn').addEventListener('click', () => {
      this.stopAllAudio();
      this.exampleStepIndex = 0;
      this.saveProfileState();
      this.renderExamplesStage(container, ch);
    });

    document.getElementById('ex-flip-btn').addEventListener('click', () => {
      this.board.flip();
    });

    container.querySelectorAll('[data-step-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.exampleAutoPlaying = false;
        this.exampleStepIndex = parseInt(btn.dataset.stepIdx, 10);
        this.saveProfileState();
        this.audio.playMove();
        this.renderExamplesStage(container, ch, { speakCurrent: this.audio.prefs.autoRead });
      });
    });

    document.getElementById('start-practice-btn').addEventListener('click', () => {
      this.stopAllAudio();
      this.activeStage = 'exercises';
      this.activeExerciseIndex = 0;
      this.initExerciseState(0);
      this.saveProfileState();
      this.renderMain();
    });

    if (speakCurrent && !this.exampleAutoPlaying) {
      this.audio.speak(currentStep.commentary, { id: 'example-step' });
    }

    this.syncAudioUI();
  }

  async runExampleAutoPlay(container, ch) {
    const example = ch.examples[this.activeExampleIndex] || ch.examples[0];
    while (this.exampleAutoPlaying && this.activeStage === 'examples') {
      this.renderExamplesStage(container, ch, { speakCurrent: false });
      const step = example.steps[this.exampleStepIndex];
      await this.audio.speak(step.commentary, { id: 'example-step' });
      if (!this.exampleAutoPlaying || this.activeStage !== 'examples') break;
      if (this.exampleStepIndex >= example.steps.length - 1) {
        this.exampleAutoPlaying = false;
        this.renderExamplesStage(container, ch, { speakCurrent: false });
        break;
      }
      await new Promise((r) => setTimeout(r, 650));
      if (!this.exampleAutoPlaying || this.activeStage !== 'examples') break;
      this.exampleStepIndex++;
      this.saveProfileState();
      this.audio.playMove();
    }
  }

  // =========================================================================
  // STAGE 3: PRACTICE EXERCISES (WITH MOVE-BY-MOVE COMMENTARY + AUDIO)
  // =========================================================================
  initExerciseState(idx) {
    const ch = this.getChapter();
    this.activeExerciseIndex = Math.max(0, Math.min(idx, ch.exercises.length - 1));
    const ex = ch.exercises[this.activeExerciseIndex];
    this.exEngine = new ChessEngine(ex.fen);
    this.exStepIndex = 0;
    this.exSolvedNow = false;
    this.exHintLevel = 0;
    this.exLastMove = null;
    this.exHighlights = [];
    this.exArrows = [];
    this.exLocked = false;
    this.exFeed = [
      {
        type: 'reply',
        label: 'Position Ready',
        text: `Make your move on the board (${this.exEngine.turn === 'w' ? 'White' : 'Black'} to play). After every move, you’ll get instant commentary on why it’s right or wrong.`,
      },
    ];
  }

  renderExercisesStage(container, ch) {
    const sec = this.getActiveSectionConfig();
    const ex = ch.exercises[this.activeExerciseIndex];
    const hasNextEx = this.activeExerciseIndex < ch.exercises.length - 1;
    const nextChapter = sec.chapters.find((c) => c.number === ch.number + 1);

    container.innerHTML = `
      <div class="exercise-strip">
        ${ch.exercises
          .map((item, idx) => {
            const solved = this.solvedExercises.has(item.id);
            const active = idx === this.activeExerciseIndex;
            return `
              <button class="ex-pill ${active ? 'active' : ''} ${solved ? 'solved' : ''}" data-ex-idx="${idx}">
                <span>Ex ${idx + 1}</span>
                ${solved ? '<span class="check-mark">✓</span>' : ''}
              </button>
            `;
          })
          .join('')}
      </div>

      <div class="study-layout">
        <div class="board-column">
          <div class="board-toolbar">
            <div class="turn-pill">
              <span class="turn-dot ${this.exEngine.turn === 'w' ? 'white' : 'black'}"></span>
              <span>${this.exSolvedNow ? 'Exercise Complete!' : `${this.exEngine.turn === 'w' ? 'White' : 'Black'} to move`}</span>
            </div>
            <div class="btn-row">
              <button class="btn btn-ghost btn-sm" id="puzzle-hint-btn" ${this.exSolvedNow ? 'disabled' : ''}>
                💡 Hint
              </button>
              <button class="btn btn-ghost btn-sm" id="puzzle-reset-btn">Reset</button>
              <button class="btn btn-ghost btn-sm" id="puzzle-flip-btn">Flip</button>
            </div>
          </div>
          <div id="puzzle-board-mount"></div>
        </div>

        <div class="coach-panel">
          <div class="card">
            <div class="exercise-meta-header">
              <h2>${this.activeExerciseIndex + 1}. ${ex.title}</h2>
              <div class="btn-row">
                <span class="goal-badge">${ex.goal}</span>
                <button class="listen-btn" id="listen-prompt-btn" data-listen-id="ex-prompt" title="Listen to exercise prompt">
                  🔊 Listen
                </button>
              </div>
            </div>
            <p class="prompt-text">${ex.prompt}</p>
          </div>

          <div class="card">
            <div class="exercise-meta-header" style="margin-bottom:10px;">
              <h3>Move-by-Move Commentary</h3>
              <span class="chapter-score">Step ${Math.min(this.exStepIndex + 1, ex.steps.length)} / ${ex.steps.length}</span>
            </div>
            <div class="commentary-feed" id="commentary-feed">
              ${this.exFeed
                .map(
                  (entry, idx) => `
                <div class="comment-entry ${entry.type}">
                  <div class="comment-label-row">
                    <div class="comment-label">${entry.label}</div>
                    <button class="listen-btn" data-feed-idx="${idx}" data-listen-id="feed-${idx}" title="Listen to this commentary">
                      🔊
                    </button>
                  </div>
                  <div>${entry.text}</div>
                </div>
              `
                )
                .join('')}
            </div>
          </div>

          <div class="btn-row">
            ${
              hasNextEx
                ? `<button class="btn ${this.exSolvedNow ? 'btn-success' : 'btn-secondary'}" id="next-ex-btn">
                    Next Exercise (${this.activeExerciseIndex + 2}/${ch.exercises.length}) →
                  </button>`
                : nextChapter
                ? `<button class="btn ${this.exSolvedNow ? 'btn-success' : 'btn-secondary'}" id="next-ch-btn">
                    Next Chapter: ${nextChapter.title} →
                  </button>`
                : this.activeSection === 'endgame'
                ? `<button class="btn btn-success" id="go-middlegame-btn">
                    🎉 Continue to Middlegame Strategies →
                  </button>`
                : this.activeSection === 'middlegame'
                ? `<button class="btn btn-success" id="go-openings-btn">
                    🎉 Continue to Opening Theories →
                  </button>`
                : `<button class="btn btn-success" disabled>🎉 All ${sec.chapters.length} ${sec.label} Chapters Complete!</button>`
            }
          </div>
        </div>
      </div>
    `;

    const boardMount = document.getElementById('puzzle-board-mount');
    this.board = new ChessBoard(boardMount, {
      interactive: !this.exSolvedNow && !this.exLocked,
      orientation: ex.orientation || 'w',
      onMoveAttempt: (uci) => this.handleExerciseMove(uci),
    });
    this.board.setState({
      engine: this.exEngine,
      interactive: !this.exSolvedNow && !this.exLocked,
      orientation: ex.orientation || 'w',
      lastMove: this.exLastMove,
      highlights: this.exHighlights,
      arrows: this.exArrows,
    });

    const feedEl = document.getElementById('commentary-feed');
    if (feedEl) feedEl.scrollTop = feedEl.scrollHeight;

    // Listen to prompt
    document.getElementById('listen-prompt-btn').addEventListener('click', () => {
      if (this.audio.isSpeaking && this.audio.currentId === 'ex-prompt') {
        this.audio.stop();
        return;
      }
      this.audio.speak(`${ex.title}. Goal: ${ex.goal}. ${ex.prompt}`, { id: 'ex-prompt' });
    });

    // Listen to individual commentary entries
    container.querySelectorAll('[data-feed-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.feedIdx, 10);
        const listenId = `feed-${idx}`;
        if (this.audio.isSpeaking && this.audio.currentId === listenId) {
          this.audio.stop();
          return;
        }
        const entry = this.exFeed[idx];
        if (entry) {
          this.audio.speak(`${entry.label}. ${entry.text}`, { id: listenId });
        }
      });
    });

    container.querySelectorAll('[data-ex-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.stopAllAudio();
        this.initExerciseState(parseInt(btn.dataset.exIdx, 10));
        this.saveProfileState();
        this.renderExercisesStage(container, ch);
      });
    });

    document.getElementById('puzzle-reset-btn').addEventListener('click', () => {
      this.stopAllAudio();
      this.initExerciseState(this.activeExerciseIndex);
      this.renderExercisesStage(container, ch);
    });

    document.getElementById('puzzle-flip-btn').addEventListener('click', () => {
      this.board.flip();
    });

    document.getElementById('puzzle-hint-btn').addEventListener('click', () => {
      this.handleHint(ex, container, ch);
    });

    const nextExBtn = document.getElementById('next-ex-btn');
    if (nextExBtn) {
      nextExBtn.addEventListener('click', () => {
        this.stopAllAudio();
        this.initExerciseState(this.activeExerciseIndex + 1);
        this.saveProfileState();
        this.renderExercisesStage(container, ch);
      });
    }

    const nextChBtn = document.getElementById('next-ch-btn');
    if (nextChBtn && nextChapter) {
      nextChBtn.addEventListener('click', () => {
        this.stopAllAudio();
        this.activeChapterId = nextChapter.id;
        this.activeChapterBySection[this.activeSection] = nextChapter.id;
        this.activeStage = 'principles';
        this.activeExampleIndex = 0;
        this.exampleStepIndex = 0;
        this.activeExerciseIndex = 0;
        this.exEngine = null;
        this.saveProfileState();
        this.renderSidebar();
        this.renderMain();
      });
    }

    const goMiddlegameBtn = document.getElementById('go-middlegame-btn');
    if (goMiddlegameBtn) {
      goMiddlegameBtn.addEventListener('click', () => {
        this.stopAllAudio();
        this.activeSection = 'middlegame';
        this.activeChapterId = MIDDLEGAME_CHAPTERS[0].id;
        this.activeChapterBySection.middlegame = MIDDLEGAME_CHAPTERS[0].id;
        this.activeStage = 'principles';
        this.activeExampleIndex = 0;
        this.exampleStepIndex = 0;
        this.activeExerciseIndex = 0;
        this.exEngine = null;
        document.querySelectorAll('.nav-section').forEach((navSec) => {
          navSec.classList.toggle('active', navSec.dataset.section === 'middlegame');
        });
        this.saveProfileState();
        this.renderSidebar();
        this.renderMain();
      });
    }

    const goOpeningsBtn = document.getElementById('go-openings-btn');
    if (goOpeningsBtn) {
      goOpeningsBtn.addEventListener('click', () => {
        this.stopAllAudio();
        this.activeSection = 'openings';
        this.activeChapterId = OPENINGS_CHAPTERS[0].id;
        this.activeChapterBySection.openings = OPENINGS_CHAPTERS[0].id;
        this.activeStage = 'principles';
        this.activeExampleIndex = 0;
        this.exampleStepIndex = 0;
        this.activeExerciseIndex = 0;
        this.exEngine = null;
        document.querySelectorAll('.nav-section').forEach((navSec) => {
          navSec.classList.toggle('active', navSec.dataset.section === 'openings');
        });
        this.saveProfileState();
        this.renderSidebar();
        this.renderMain();
      });
    }

    this.syncAudioUI();
  }

  handleHint(ex, container, ch) {
    if (this.exSolvedNow) return;
    const step = ex.steps[this.exStepIndex];
    const bestUci = step.accept[0];
    this.exHintLevel++;

    let spoken = '';
    if (this.exHintLevel === 1) {
      spoken = `Hint: ${ex.hint}`;
      this.exFeed.push({
        type: 'hint',
        label: 'Hint 1 — Thought Process',
        text: ex.hint,
      });
    } else if (this.exHintLevel === 2) {
      const fromSq = bestUci.slice(0, 2);
      this.exHighlights = [{ square: fromSq, color: 'amber' }];
      const msg = `Focus on the piece on ${fromSq}. Look for the move that best applies this chapter’s principle.`;
      spoken = msg;
      this.exFeed.push({
        type: 'hint',
        label: 'Hint 2 — Piece to Move',
        text: msg,
      });
    } else {
      const fromSq = bestUci.slice(0, 2);
      const toSq = bestUci.slice(2, 4);
      this.exHighlights = [
        { square: fromSq, color: 'green' },
        { square: toSq, color: 'green' },
      ];
      this.exArrows = [{ from: fromSq, to: toSq, color: 'green' }];
      const probe = this.exEngine.clone();
      const rec = probe.moveUci(bestUci);
      const msg = `Play ${rec ? rec.san : bestUci} (${fromSq} → ${toSq}). Try playing it on the board!`;
      spoken = msg;
      this.exFeed.push({
        type: 'hint',
        label: 'Solution Move',
        text: msg,
      });
    }

    this.renderExercisesStage(container, ch);
    if (this.audio.prefs.autoRead && spoken) {
      this.audio.speak(spoken, { id: `feed-${this.exFeed.length - 1}` });
    }
  }

  handleExerciseMove(uci) {
    if (this.exSolvedNow || this.exLocked) return;
    const ch = this.getChapter();
    const ex = ch.exercises[this.activeExerciseIndex];
    const step = ex.steps[this.exStepIndex];
    const stageBody = document.getElementById('stage-body');

    const probe = this.exEngine.clone();
    const moveRec = probe.moveUci(uci);
    if (!moveRec) return;

    const isAccepted =
      step.accept.includes(uci) ||
      (uci.length === 5 && step.accept.includes(uci.slice(0, 4))) ||
      (probe.isCheckmate() && this.exStepIndex === ex.steps.length - 1);

    if (isAccepted) {
      this.exEngine.moveUci(uci);
      this.exLastMove = { from: moveRec.from, to: moveRec.to };
      this.exHighlights = step.highlights || [];
      this.exArrows = step.arrows || [];
      this.exHintLevel = 0;

      this.exFeed.push({
        type: 'correct',
        label: `✓ Correct — ${moveRec.san}`,
        text: step.correctComment,
      });

      const isFinalStep = this.exStepIndex >= ex.steps.length - 1;
      if (isFinalStep) {
        this.audio.playSolved();
        this.exSolvedNow = true;
        this.solvedExercises.add(ex.id);
        this.saveProfileState();
        this.exFeed.push({
          type: 'solved',
          label: '★ Exercise Mastered!',
          text: 'Well done! You applied the principle accurately. Move on to the next exercise or reset to practice again.',
        });
        this.renderSidebar();
        this.renderExercisesStage(stageBody, ch);
        if (this.audio.prefs.autoRead) {
          this.audio.speak(`Correct! ${step.correctComment} Exercise mastered!`, {
            id: `feed-${this.exFeed.length - 2}`,
          });
        }
      } else if (step.reply) {
        this.audio.playCorrect();
        this.exLocked = true;
        this.renderExercisesStage(stageBody, ch);

        const expectedChId = ch.id;
        const expectedExIdx = this.activeExerciseIndex;
        const playReply = () => {
          if (
            this.activeChapterId !== expectedChId ||
            this.activeExerciseIndex !== expectedExIdx ||
            !this.exLocked
          ) {
            return;
          }
          const replyRec = this.exEngine.moveUci(step.reply.uci);
          if (replyRec) {
            this.audio.playMove();
            this.exLastMove = { from: replyRec.from, to: replyRec.to };
            this.exHighlights = [];
            this.exArrows = [];
            this.exFeed.push({
              type: 'reply',
              label: `Opponent replies — ${replyRec.san}`,
              text: step.reply.commentary,
            });
          }
          this.exStepIndex++;
          this.exLocked = false;
          this.renderExercisesStage(stageBody, ch);
          if (this.audio.prefs.autoRead && replyRec) {
            this.audio.speak(`Opponent plays ${replyRec.san}. ${step.reply.commentary}`, {
              id: `feed-${this.exFeed.length - 1}`,
            });
          }
        };

        if (this.audio.prefs.autoRead) {
          // Wait briefly or let correct comment finish before opponent replies
          this.audio
            .speak(`Correct! ${step.correctComment}`, { id: `feed-${this.exFeed.length - 1}` })
            .then(() => {
              if (this.exLocked) setTimeout(playReply, 350);
            });
        } else {
          setTimeout(playReply, 550);
        }
      } else {
        this.audio.playCorrect();
        this.exStepIndex++;
        this.renderExercisesStage(stageBody, ch);
        if (this.audio.prefs.autoRead) {
          this.audio.speak(`Correct! ${step.correctComment}`, { id: `feed-${this.exFeed.length - 1}` });
        }
      }
    } else {
      this.audio.playWrong();
      let feedback = '';
      if (step.wrongMoves && step.wrongMoves[uci]) {
        feedback = step.wrongMoves[uci];
      } else if (probe.isStalemate()) {
        feedback = `${moveRec.san} causes STALEMATE! Your opponent is not in check and has no legal moves left, turning a win into a draw. Always check that the enemy king still has a legal move before playing a non-check.`;
      } else {
        feedback = step.defaultWrongComment || 'Not the most accurate move here. Think about the chapter’s core principle and try again!';
      }

      this.exHighlights = [
        { square: moveRec.from, color: 'red' },
        { square: moveRec.to, color: 'red' },
      ];
      this.exArrows = [{ from: moveRec.from, to: moveRec.to, color: 'red' }];
      this.exFeed.push({
        type: 'wrong',
        label: `✕ Incorrect — ${moveRec.san}`,
        text: feedback,
      });

      this.renderExercisesStage(stageBody, ch);
      if (this.audio.prefs.autoRead) {
        this.audio.speak(`Incorrect. ${feedback}`, { id: `feed-${this.exFeed.length - 1}` });
      }
    }
  }

  // =========================================================================
  // AI Coach Drawer (connects to FastAPI + Google ADK Runner)
  // =========================================================================

  getActiveChapterObj() {
    const sec = SECTIONS[this.activeSection] || SECTIONS.endgame;
    return sec.chapters.find((c) => c.id === this.activeChapterId) || sec.chapters[0];
  }

  getCurrentBoardFen() {
    if (this.activeStage === 'exercises' && this.exEngine) {
      return this.exEngine.fen();
    }
    if (this.activeStage === 'examples') {
      const ch = this.getActiveChapterObj();
      const ex = ch?.examples?.[this.activeExampleIndex] || ch?.examples?.[0];
      const step = ex?.steps?.[this.exampleStepIndex];
      if (step?.fen) return step.fen;
      if (ex?.startFen) return ex.startFen;
    }
    return null;
  }

  updateCoachContextBadge() {
    const badgeEl = document.getElementById('ai-coach-context-badge');
    if (!badgeEl) return;
    const ch = this.getActiveChapterObj();
    const secLabel =
      this.activeSection === 'middlegame'
        ? 'Middlegame'
        : this.activeSection === 'openings'
        ? 'Openings'
        : 'Endgame';
    const fen = this.getCurrentBoardFen();
    badgeEl.textContent = fen
      ? `${secLabel} Ch. ${ch.number} · Live Board Attached`
      : `${secLabel} Ch. ${ch.number}`;
  }

  appendCoachMessage(role, text) {
    const listEl = document.getElementById('ai-coach-messages');
    if (!listEl) return null;
    const div = document.createElement('div');
    div.className = `ai-coach-msg ai-coach-msg-${role}`;
    div.textContent = text;
    listEl.appendChild(div);
    listEl.scrollTop = listEl.scrollHeight;
    return div;
  }

  setCoachOfflineBanner(visible) {
    const banner = document.getElementById('ai-coach-offline-banner');
    if (!banner) return;
    banner.classList.toggle('hidden', !visible);
  }

  async checkCoachServerHealth() {
    if (window.location.protocol === 'file:') {
      this.setCoachOfflineBanner(true);
      return false;
    }
    try {
      const resp = await fetch('/health', { method: 'GET' });
      const ok = resp.ok;
      this.setCoachOfflineBanner(!ok);
      return ok;
    } catch {
      this.setCoachOfflineBanner(true);
      return false;
    }
  }

  bindCoachEvents() {
    const fab = document.getElementById('ai-coach-fab');
    const drawer = document.getElementById('ai-coach-drawer');
    const closeBtn = document.getElementById('ai-coach-close-btn');
    const form = document.getElementById('ai-coach-form');
    const input = document.getElementById('ai-coach-input');
    const quickActions = document.getElementById('ai-coach-quick-actions');

    if (!fab || !drawer || !form || !input) return;

    const openDrawer = () => {
      drawer.classList.remove('collapsed');
      drawer.setAttribute('aria-hidden', 'false');
      fab.setAttribute('aria-expanded', 'true');
      fab.classList.add('hidden');
      this.updateCoachContextBadge();
      this.checkCoachServerHealth();
      input.focus();
    };

    const closeDrawer = () => {
      drawer.classList.add('collapsed');
      drawer.setAttribute('aria-hidden', 'true');
      fab.setAttribute('aria-expanded', 'false');
      fab.classList.remove('hidden');
    };

    fab.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);

    if (quickActions) {
      quickActions.addEventListener('click', (e) => {
        const chip = e.target.closest('[data-coach-prompt]');
        if (!chip) return;
        const prompt = chip.getAttribute('data-coach-prompt');
        if (prompt) this.sendCoachMessage(prompt);
      });
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = input.value.trim();
      if (!text) return;
      input.value = '';
      this.sendCoachMessage(text);
    });
  }

  async sendCoachMessage(messageText) {
    if (this.coachBusy) return;
    this.updateCoachContextBadge();
    this.appendCoachMessage('user', messageText);

    if (window.location.protocol === 'file:') {
      this.setCoachOfflineBanner(true);
      this.appendCoachMessage(
        'system',
        'Start the ADK server with uvicorn server:app to chat with your AI Coach.'
      );
      return;
    }

    const sendBtn = document.getElementById('ai-coach-send-btn');
    this.coachBusy = true;
    if (sendBtn) sendBtn.disabled = true;

    const thinkingEl = this.appendCoachMessage('model', 'Thinking...');
    const ch = this.getActiveChapterObj();
    const profile = this.profileStore.getActiveProfile();

    try {
      const resp = await fetch('/api/coach/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: profile?.name ? profile.name.toLowerCase().replace(/\s+/g, '_') : 'guest',
          session_id: this.coachSessionId,
          message: messageText,
          fen: this.getCurrentBoardFen(),
          topic: this.activeSection,
          chapter: ch?.number || 1,
        }),
      });

      if (!resp.ok) {
        const errBody = await resp.json().catch(() => ({}));
        const detail =
          errBody.detail ||
          'Start the ADK server with uvicorn server:app to chat with your AI Coach.';
        if (thinkingEl) thinkingEl.textContent = detail;
        this.setCoachOfflineBanner(resp.status === 404);
        return;
      }

      const data = await resp.json();
      this.setCoachOfflineBanner(false);
      if (data.session_id) this.coachSessionId = data.session_id;
      if (thinkingEl) {
        thinkingEl.textContent = data.reply || 'No response received.';
      }
      if (data.hitl_pending) {
        this.appendCoachMessage(
          'system',
          'Confirmation required: reply explicitly to confirm or cancel this destructive action.'
        );
      }
    } catch {
      this.setCoachOfflineBanner(true);
      if (thinkingEl) {
        thinkingEl.className = 'ai-coach-msg ai-coach-msg-system';
        thinkingEl.textContent =
          'Start the ADK server with uvicorn server:app to chat with your AI Coach.';
      }
    } finally {
      this.coachBusy = false;
      if (sendBtn) sendBtn.disabled = false;
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new ChessTutorialApp();
});
