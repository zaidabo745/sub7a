import { GoogleGenAI, Type } from "@google/genai";

document.addEventListener('DOMContentLoaded', () => {
    // --- DOM Elements ---
    const counterDisplay = document.getElementById('counter') as HTMLDivElement;
    const counterWrapper = document.querySelector('.counter-wrapper') as HTMLElement;
    const resetButton = document.getElementById('reset-button') as HTMLButtonElement;
    
    // Top Bar
    const dhikrSelectButton = document.getElementById('dhikr-select-button') as HTMLButtonElement;
    const adhkarButton = document.getElementById('adhkar-button') as HTMLButtonElement;
    const settingsButton = document.getElementById('settings-button') as HTMLButtonElement;
    const statsButton = document.getElementById('stats-button') as HTMLButtonElement;
    const historyButton = document.getElementById('history-button') as HTMLButtonElement;
    const remindersButton = document.getElementById('reminders-button') as HTMLButtonElement;

    // Bottom Bar
    const soundToggleButton = document.getElementById('sound-toggle-button') as HTMLButtonElement;
    const vibrationToggleButton = document.getElementById('vibration-toggle-button') as HTMLButtonElement;
    const ambientToggleButton = document.getElementById('ambient-toggle-button') as HTMLButtonElement;

    // Modals & Controls
    const settingsModal = document.getElementById('settings-modal') as HTMLDivElement;
    const closeSettingsButton = document.getElementById('close-settings') as HTMLButtonElement;
    
    const dhikrListModal = document.getElementById('dhikr-list-modal') as HTMLDivElement;
    const closeDhikrListButton = document.getElementById('close-dhikr-list') as HTMLButtonElement;
    const dhikrListContainer = document.getElementById('dhikr-list') as HTMLDivElement;
    const newDhikrInput = document.getElementById('new-dhikr-input') as HTMLInputElement;
    const saveNewDhikrButton = document.getElementById('save-new-dhikr-button') as HTMLButtonElement;

    const goalReachedModal = document.getElementById('goal-reached-modal') as HTMLDivElement;
    const closeGoalModalButton = document.getElementById('close-goal-modal') as HTMLButtonElement;
    
    // Theme
    const themeSelect = document.getElementById('theme-select') as HTMLSelectElement;

    // Goal & Progress
    const goalDisplay = document.getElementById('goal-display') as HTMLDivElement;
    const progressBar = document.getElementById('progress-bar') as HTMLDivElement;
    
    // Set Goal Modal
    const setGoalModal = document.getElementById('set-goal-modal') as HTMLDivElement;
    const closeSetGoalModalButton = document.getElementById('close-set-goal-modal') as HTMLButtonElement;
    const setGoalDhikrNameDisplay = document.getElementById('set-goal-dhikr-name') as HTMLParagraphElement;
    const setGoalInput = document.getElementById('set-goal-input') as HTMLInputElement;
    const setGoalSaveButton = document.getElementById('set-goal-save-button') as HTMLButtonElement;

    // Stats Modal
    const statsModal = document.getElementById('stats-modal') as HTMLDivElement;
    const closeStatsButton = document.getElementById('close-stats') as HTMLButtonElement;
    const statsDhikrSelect = document.getElementById('stats-dhikr-select') as HTMLSelectElement;
    const statsPeriodTabs = document.getElementById('stats-period-tabs') as HTMLDivElement;
    const statsDisplay = document.getElementById('stats-display') as HTMLParagraphElement;
    const statsChartBar = document.getElementById('stats-chart-bar') as HTMLDivElement;
    const statsChartLabel = document.getElementById('stats-chart-label') as HTMLSpanElement;
    const statsGoalDisplay = document.getElementById('stats-goal-display') as HTMLParagraphElement;

    // Adhkar Modal
    const adhkarModal = document.getElementById('adhkar-modal') as HTMLDivElement;
    const closeAdhkarButton = document.getElementById('close-adhkar') as HTMLButtonElement;
    const adhkarListContainer = document.querySelector('#adhkar-modal .adhkar-list') as HTMLDivElement;

    // History Modal
    const historyModal = document.getElementById('history-modal') as HTMLDivElement;
    const closeHistoryButton = document.getElementById('close-history') as HTMLButtonElement;
    const historyContent = document.getElementById('history-content') as HTMLDivElement;

    // Dhikr Scroller & Background
    const dhikrScrollerContainer = document.getElementById('dhikr-scroller-container') as HTMLDivElement;
    const dhikrBackgroundText = document.getElementById('dhikr-background-text') as HTMLDivElement;

    // Audio
    const clickSound = document.getElementById('click-sound') as HTMLAudioElement;
    const ambientSound = document.getElementById('ambient-sound') as HTMLAudioElement;

    // Vibration Settings
    const setGoalVibrationButton = document.getElementById('set-goal-vibration-button') as HTMLButtonElement;
    const setResetVibrationButton = document.getElementById('set-reset-vibration-button') as HTMLButtonElement;
    
    // Vibration Pattern Modal
    const vibrationPatternModal = document.getElementById('vibration-pattern-modal') as HTMLDivElement;
    const closeVibrationPatternModalButton = document.getElementById('close-vibration-pattern-modal') as HTMLButtonElement;
    const vibrationPatternTitle = document.getElementById('vibration-pattern-title') as HTMLHeadingElement;
    const vibrationPatternInput = document.getElementById('vibration-pattern-input') as HTMLInputElement;
    const testVibrationPatternButton = document.getElementById('test-vibration-pattern-button') as HTMLButtonElement;
    const saveVibrationPatternButton = document.getElementById('save-vibration-pattern-button') as HTMLButtonElement;
    const resetVibrationPatternButton = document.getElementById('reset-vibration-pattern-button') as HTMLButtonElement;

    // Gemini AI Modal
    const aiSuggestButton = document.getElementById('ai-suggest-button') as HTMLButtonElement;
    const aiSuggestAdhkarButton = document.getElementById('ai-suggest-adhkar-button') as HTMLButtonElement;
    const geminiModal = document.getElementById('gemini-modal') as HTMLDivElement;
    const geminiModalTitle = document.getElementById('gemini-title') as HTMLHeadingElement;
    const closeGeminiModalButton = document.getElementById('close-gemini-modal') as HTMLButtonElement;
    const geminiPromptInput = document.getElementById('gemini-prompt-input') as HTMLInputElement;
    const geminiGenerateButton = document.getElementById('gemini-generate-button') as HTMLButtonElement;
    const geminiResultsContainer = document.getElementById('gemini-results-container') as HTMLDivElement;
    const geminiButtonText = geminiGenerateButton.querySelector('.button-text') as HTMLSpanElement;
    const geminiLoader = geminiGenerateButton.querySelector('.loader') as HTMLDivElement;

    // Reset Confirmation Modal
    const resetConfirmModal = document.getElementById('reset-confirm-modal') as HTMLDivElement;
    const closeResetConfirmModalButton = document.getElementById('close-reset-confirm-modal') as HTMLButtonElement;
    const resetConfirmYesButton = document.getElementById('reset-confirm-yes') as HTMLButtonElement;
    const resetConfirmNoButton = document.getElementById('reset-confirm-no') as HTMLButtonElement;

    // Delete Dhikr Confirmation Modal
    const deleteDhikrConfirmModal = document.getElementById('delete-dhikr-confirm-modal') as HTMLDivElement;
    const closeDeleteDhikrModalButton = document.getElementById('close-delete-dhikr-modal') as HTMLButtonElement;
    const deleteDhikrYesButton = document.getElementById('delete-dhikr-yes') as HTMLButtonElement;
    const deleteDhikrNoButton = document.getElementById('delete-dhikr-no') as HTMLButtonElement;
    const deleteDhikrNameDisplay = document.getElementById('delete-dhikr-name') as HTMLParagraphElement;

    // Reminders Modal
    const remindersModal = document.getElementById('reminders-modal') as HTMLDivElement;
    const closeRemindersModalButton = document.getElementById('close-reminders-modal') as HTMLButtonElement;
    const remindersList = document.getElementById('reminders-list') as HTMLDivElement;
    const addReminderButton = document.getElementById('add-reminder-button') as HTMLButtonElement;
    const remindersPermissionStatus = document.getElementById('reminders-permission-status') as HTMLParagraphElement;
    const showHowToNotificationsButton = document.getElementById('show-how-to-notifications-button') as HTMLButtonElement;


    // Add Reminder Modal
    const addReminderModal = document.getElementById('add-reminder-modal') as HTMLDivElement;
    const closeAddReminderModalButton = document.getElementById('close-add-reminder-modal') as HTMLButtonElement;
    const reminderDhikrSelect = document.getElementById('reminder-dhikr-select') as HTMLSelectElement;
    const reminderTimeInput = document.getElementById('reminder-time-input') as HTMLInputElement;
    const saveReminderButton = document.getElementById('save-reminder-button') as HTMLButtonElement;

    // How-to Notifications Modal
    const howToNotificationsModal = document.getElementById('how-to-notifications-modal') as HTMLDivElement;
    const closeHowToModalButton = document.getElementById('close-how-to-modal') as HTMLButtonElement;
    const closeHowToNotificationsModalButton = document.getElementById('close-how-to-notifications-modal') as HTMLButtonElement;

    // Delete Reminder Confirmation Modal
    const deleteReminderConfirmModal = document.getElementById('delete-reminder-confirm-modal') as HTMLDivElement;
    const closeDeleteReminderModalButton = document.getElementById('close-delete-reminder-modal') as HTMLButtonElement;
    const deleteReminderYesButton = document.getElementById('delete-reminder-yes') as HTMLButtonElement;
    const deleteReminderNoButton = document.getElementById('delete-reminder-no') as HTMLButtonElement;

    // New Settings Elements
    const notificationSoundSelect = document.getElementById('notification-sound-select') as HTMLSelectElement;
    const vibrationIntensitySlider = document.getElementById('vibration-intensity-slider') as HTMLInputElement;

    // New Audio Elements for Notifications
    const notificationSounds = {
        ding: document.getElementById('notification-sound-ding') as HTMLAudioElement,
        bell: document.getElementById('notification-sound-bell') as HTMLAudioElement,
        subtle: document.getElementById('notification-sound-subtle') as HTMLAudioElement,
    };


    // --- SVG Icons ---
    const ICONS = {
        soundOn: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 5V4L8 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>`,
        soundOff: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51c.63-1.09.98-2.36.98-3.71 0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>`,
        vibrationOn: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M0 15h2V9H0v6zm3 2h2V7H3v10zm19-8v6h2V9h-2zm-3 8h2V7h-2v10zM16.5 3h-9C6.67 3 6 3.67 6 4.5v15c0 .83.67 1.5 1.5 1.5h9c.83 0 1.5-.67 1.5-1.5v-15c0-.83-.67-1.5-1.5-1.5zM16 19H8V5h8v14z"/></svg>`,
        vibrationOff: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M3.83 5.24 2.56 3.97l1.41-1.41 15.49 15.49-1.41 1.41-2.12-2.12H7.5c-.83 0-1.5-.67-1.5-1.5v-10.2L3.83 5.24zM8 5h8v10.17l-2-2V7h-2v2.17l-2-2V5zm8 14h-8v-1.17l2 2V19h4v-1.17l2 2V19zM0 15h2V9H0v6zm3 2h2V7H3v10zm19-8v6h2V9h-2zm-3 8h2V7h-2v10z"/></svg>`,
        ambientOn: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3c-4.97 0-9 4.03-9 9v7c0 1.1.9 2 2 2h4v-8H5v-1c0-3.87 3.13-7 7-7s7 3.13 7 7v1h-4v8h4c1.1 0 2-.9 2-2v-7c0-4.97-4.03-9-9-9z"/></svg>`,
        ambientOff: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M4.27 3L3 4.27l2.02 2.02C4.43 7.03 4 8.03 4 9v7c0 1.1.9 2 2 2h4v-8H6v-1c0-1.48.68-2.82 1.76-3.73L4.27 3zM19.73 21 18 19.27V21h-4v-8h4v-1c0-3.87-3.13-7-7-7-.76 0-1.48.12-2.17.34L7.38 5.89C8.89 4.69 10.82 4 13 4c4.97 0 9 4.03 9 9v7c0 .4-.06.78-.17 1.14L19.73 21z"/></svg>`,
        trash: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>`,
        goal: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M14.4 6L14 4H5v17h2v-7h5.6l.4 2h7V6h-5.6z"/></svg>`
    };

    // --- Default Dhikr List ---
    const DEFAULT_DHIKR_LIST = [
        'استغفر الله',
        'سبحان الله',
        'الحمد لله',
        'لا اله الا الله',
        'الله اكبر',
        'اللهم صل وسلم وبارك على نبينا محمد',
        'لا اله الا الله وحده لا شريك له له الملك وله الحمد وهو على كل شيء قدير',
        'سبحان الله وبحمده سبحان الله العظيم'
    ];

    // --- State ---
    let state = {
        currentDhikr: DEFAULT_DHIKR_LIST[0],
        dhikrList: [...DEFAULT_DHIKR_LIST],
        counts: {}, // { 'سبحان الله': 123 }
        goals: {}, // { 'سبحان الله': 100 }
        stats: {}, // { '2023-10-27': { 'سبحان الله': 50, lastUpdated: 167... } }
        reminders: [], // { id: '...', dhikr: '...', time: 'HH:MM', enabled: true, lastTriggered: 'YYYY-MM-DD' }
        settings: {
            sound: true,
            vibration: true,
            ambient: false,
            theme: 'dark',
            notificationSound: 'ding',
            vibrationIntensity: 40,
            vibrationPatterns: {
                goalReached: [200, 100, 200],
                counterReset: [100, 50, 100],
            }
        }
    };
    
    // Vibration pattern editing
    let editingVibrationEvent: 'goalReached' | 'counterReset' | null = null;
    const VIBRATION_DEFAULTS = {
        goalReached: [200, 100, 200],
        counterReset: [100, 50, 100],
    };

    // Management logic
    let dhikrToDelete: string | null = null;
    let dhikrToEditGoal: string | null = null;
    let reminderToDeleteId: string | null = null;
    let geminiContext: 'dhikr' | 'adhkar' = 'dhikr';

    // --- Core Functions ---

    const getToday = () => new Date().toISOString().split('T')[0];

    const loadState = () => {
        const savedStateJSON = localStorage.getItem('sub7aState');
        if (savedStateJSON) {
            const savedState = JSON.parse(savedStateJSON);

            // Ensure default dhikr are always present
            const userAddedDhikr = savedState.dhikrList.filter(d => !DEFAULT_DHIKR_LIST.includes(d));
            const finalDhikrList = [...DEFAULT_DHIKR_LIST, ...userAddedDhikr];

            const defaultSettings = {
                sound: true,
                vibration: true,
                ambient: false,
                theme: 'dark',
                notificationSound: 'ding',
                vibrationIntensity: 40,
                vibrationPatterns: VIBRATION_DEFAULTS
            };

            const mergedSettings = { ...defaultSettings, ...savedState.settings };
            mergedSettings.vibrationPatterns = { ...defaultSettings.vibrationPatterns, ...(savedState.settings?.vibrationPatterns || {}) };
            
            state = { ...state, ...savedState, settings: mergedSettings };
            state.dhikrList = finalDhikrList;
            if (!state.dhikrList.includes(state.currentDhikr)) {
                state.currentDhikr = DEFAULT_DHIKR_LIST[0];
            }
            state.reminders = state.reminders || [];
        }
    };

    const saveState = () => {
        localStorage.setItem('sub7aState', JSON.stringify(state));
    };

    const updateCounterDisplay = () => {
        const count = state.counts[state.currentDhikr] || 0;
        const formattedCount = count.toString().padStart(2, '0');

        if (count < 10) {
            counterDisplay.innerHTML = `<span class="leading-zero">${formattedCount.charAt(0)}</span><span>${formattedCount.substring(1)}</span>`;
        } else {
            counterDisplay.textContent = formattedCount;
        }
    };

    const updateDhikrDisplay = () => {
        if (dhikrBackgroundText) {
            dhikrBackgroundText.textContent = state.currentDhikr;
        }
    };
    
    const updateProgressBar = () => {
        const count = state.counts[state.currentDhikr] || 0;
        const goal = state.goals[state.currentDhikr] || 0;
        if (goal > 0) {
            const percentage = Math.min((count / goal) * 100, 100);
            progressBar.style.width = `${percentage}%`;
            goalDisplay.textContent = `الهدف: ${count} / ${goal}`;
        } else {
            progressBar.style.width = '0%';
            goalDisplay.textContent = '';
        }
    };

    const vibrateDevice = (pattern?: number[]) => {
        if (!state.settings.vibration || typeof navigator.vibrate !== 'function') {
            return;
        }
        if (Array.isArray(pattern) && pattern.length > 0) {
            navigator.vibrate(pattern);
            return; 
        }
        if (state.settings.vibrationIntensity > 0) {
           navigator.vibrate(state.settings.vibrationIntensity);
        }
    };
    
    const playClickSound = () => {
        if (state.settings.sound) {
            clickSound.currentTime = 0;
            const promise = clickSound.play();
            if (promise !== undefined) {
                promise.catch(error => {
                    if (error.name !== 'NotAllowedError') {
                        console.error("Error playing sound:", error);
                    }
                });
            }
        }
    };

    const createRipple = (event) => {
        const ripple = document.createElement("span");
        ripple.classList.add("ripple");
        const rect = counterWrapper.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = `${size}px`;

        const clientX = event.clientX || (event.touches && event.touches[0].clientX);
        const clientY = event.clientY || (event.touches && event.touches[0].clientY);
        
        ripple.style.left = `${clientX - rect.left - size / 2}px`;
        ripple.style.top = `${clientY - rect.top - size / 2}px`;
        
        counterWrapper.appendChild(ripple);
        ripple.addEventListener('animationend', () => ripple.remove());
    };

    const incrementCounter = (event) => {
        createRipple(event);

        if (!state.counts[state.currentDhikr]) {
            state.counts[state.currentDhikr] = 0;
        }
        state.counts[state.currentDhikr]++;

        const today = getToday();
        if (!state.stats[today]) state.stats[today] = {};
        if (!state.stats[today][state.currentDhikr]) state.stats[today][state.currentDhikr] = 0;
        state.stats[today][state.currentDhikr]++;
        state.stats[today].lastUpdated = Date.now();

        updateCounterDisplay();
        updateProgressBar();
        playClickSound();

        let goalReached = false;
        const goal = state.goals[state.currentDhikr];
        if (goal > 0 && state.counts[state.currentDhikr] === goal) {
            goalReached = true;
            openModal(goalReachedModal);
            vibrateDevice(state.settings.vibrationPatterns.goalReached);
        }

        if (!goalReached) {
            vibrateDevice();
        }

        saveState();
    };

    const resetCounter = () => {
        vibrateDevice(state.settings.vibrationPatterns.counterReset);
        state.counts[state.currentDhikr] = 0;
        updateCounterDisplay();
        updateProgressBar();
        saveState();
    };

    const populateStatsDhikrSelect = () => {
        statsDhikrSelect.innerHTML = '';
        state.dhikrList.forEach(dhikr => {
            const option = document.createElement('option');
            option.value = dhikr;
            option.textContent = dhikr;
            statsDhikrSelect.appendChild(option);
        });
        statsDhikrSelect.value = state.currentDhikr;
    };

    const renderDhikrList = () => {
        dhikrListContainer.innerHTML = '';
        state.dhikrList.forEach(dhikr => {
            const item = document.createElement('div');
            item.className = 'dhikr-list-item';
    
            const mainContent = document.createElement('div');
            mainContent.className = 'dhikr-item-main';
            mainContent.onclick = () => {
                switchDhikr(dhikr);
                closeModal(dhikrListModal);
            };
    
            const nameSpan = document.createElement('span');
            nameSpan.textContent = dhikr;
            mainContent.appendChild(nameSpan);
    
            const goal = state.goals[dhikr];
            if (goal > 0) {
                const goalBadge = document.createElement('span');
                goalBadge.className = 'dhikr-goal-badge';
                goalBadge.textContent = goal.toString();
                mainContent.appendChild(goalBadge);
            }
    
            const actions = document.createElement('div');
            actions.className = 'dhikr-item-actions';
    
            const goalButton = document.createElement('button');
            goalButton.className = 'goal-dhikr-button';
            goalButton.innerHTML = ICONS.goal;
            goalButton.setAttribute('aria-label', `تحديد هدف لـ ${dhikr}`);
            goalButton.onclick = (e) => {
                e.stopPropagation();
                dhikrToEditGoal = dhikr;
                setGoalDhikrNameDisplay.textContent = `"${dhikr}"`;
                setGoalInput.value = state.goals[dhikr]?.toString() || '';
                openModal(setGoalModal);
            };
    
            const removeButton = document.createElement('button');
            removeButton.className = 'remove-dhikr-button';
            removeButton.innerHTML = ICONS.trash;
            removeButton.setAttribute('aria-label', `حذف ${dhikr}`);
            if (DEFAULT_DHIKR_LIST.includes(dhikr)) {
                removeButton.disabled = true;
            }
            removeButton.onclick = (e) => {
                e.stopPropagation();
                dhikrToDelete = dhikr;
                deleteDhikrNameDisplay.textContent = `"${dhikr}"`;
                openModal(deleteDhikrConfirmModal);
            };
    
            actions.appendChild(goalButton);
            actions.appendChild(removeButton);
    
            item.appendChild(mainContent);
            item.appendChild(actions);
            dhikrListContainer.appendChild(item);
        });
    };

    const applyTheme = (themeName) => {
        document.body.dataset.theme = themeName;
    };
    
    const updateToggleButton = (button, enabled, icons) => {
        button.innerHTML = enabled ? icons.on : icons.off;
        button.classList.toggle('off', !enabled);
    };

    const renderDhikrScroller = () => {
        if (!dhikrScrollerContainer) return;
        dhikrScrollerContainer.innerHTML = '';
        DEFAULT_DHIKR_LIST.forEach(dhikr => {
            const item = document.createElement('button');
            item.className = 'dhikr-scroller-item';
            item.textContent = dhikr;
            if (dhikr === state.currentDhikr) {
                item.classList.add('active');
            }
            item.onclick = () => {
                switchDhikr(dhikr);
            };
            dhikrScrollerContainer.appendChild(item);
        });
    };

    const initializeUI = () => {
        updateCounterDisplay();
        updateDhikrDisplay();
        updateProgressBar();
        populateStatsDhikrSelect();
        renderDhikrList();
        renderDhikrScroller();
        applyTheme(state.settings.theme);
        themeSelect.value = state.settings.theme;
        notificationSoundSelect.value = state.settings.notificationSound;
        vibrationIntensitySlider.value = state.settings.vibrationIntensity.toString();
        
        updateToggleButton(soundToggleButton, state.settings.sound, { on: ICONS.soundOn, off: ICONS.soundOff });
        
        const isVibrationSupported = 'vibrate' in navigator && typeof navigator.vibrate === 'function';
        if (!isVibrationSupported) {
            (vibrationToggleButton as HTMLButtonElement).disabled = true;
            state.settings.vibration = false;
        }
        updateToggleButton(vibrationToggleButton, state.settings.vibration, { on: ICONS.vibrationOn, off: ICONS.vibrationOff });

        updateToggleButton(ambientToggleButton, state.settings.ambient, { on: ICONS.ambientOn, off: ICONS.ambientOff });
    };

    // --- Modal Logic ---
    const openModal = (modal) => modal.classList.add('active');
    const closeModal = (modal) => {
        if (!modal) return;
        modal.classList.remove('active');
        if (modal === vibrationPatternModal) editingVibrationEvent = null;
        if (modal === setGoalModal) dhikrToEditGoal = null;
        if (modal === deleteReminderConfirmModal) reminderToDeleteId = null;
    };

    [settingsButton, dhikrSelectButton, statsButton, adhkarButton, historyButton, remindersButton].forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn === settingsButton) openModal(settingsModal);
            if (btn === dhikrSelectButton) openModal(dhikrListModal);
            if (btn === statsButton) {
                renderStats();
                openModal(statsModal);
            }
            if (btn === adhkarButton) openModal(adhkarModal);
            if (btn === historyButton) {
                renderHistory();
                openModal(historyModal);
            }
            if (btn === remindersButton) {
                renderRemindersList();
                updateRemindersPermissionStatus();
                openModal(remindersModal);
            }
        });
    });

    [closeSettingsButton, closeDhikrListButton, closeGoalModalButton, closeStatsButton, closeAdhkarButton, closeVibrationPatternModalButton, closeGeminiModalButton, closeResetConfirmModalButton, closeDeleteDhikrModalButton, closeHistoryButton, closeSetGoalModalButton, closeRemindersModalButton, closeAddReminderModalButton, closeDeleteReminderModalButton, closeHowToModalButton, closeHowToNotificationsModalButton].forEach(btn => {
       if(btn) btn.addEventListener('click', () => {
             closeModal(btn.closest('.modal-overlay'));
        });
    });

    document.querySelectorAll('.modal-overlay').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal(modal);
        });
    });

    // --- Dhikr Management ---
    const switchDhikr = (newDhikr: string) => {
        state.currentDhikr = newDhikr;
        statsDhikrSelect.value = newDhikr;
        updateDhikrDisplay();
        updateCounterDisplay();
        updateProgressBar();
        renderDhikrScroller();
        saveState();
    };

    saveNewDhikrButton.addEventListener('click', () => {
        const newDhikr = newDhikrInput.value.trim();
        if (newDhikr && !state.dhikrList.includes(newDhikr)) {
            state.dhikrList.push(newDhikr);
            populateStatsDhikrSelect();
            renderDhikrList();
            switchDhikr(newDhikr);
            newDhikrInput.value = '';
        }
    });

    deleteDhikrYesButton.addEventListener('click', () => {
        if (!dhikrToDelete) return;
        const deletedDhikr = dhikrToDelete;
        state.dhikrList = state.dhikrList.filter(d => d !== deletedDhikr);
        delete state.counts[deletedDhikr];
        delete state.goals[deletedDhikr];
        Object.keys(state.stats).forEach(date => {
            delete state.stats[date][deletedDhikr];
        });
        state.reminders = state.reminders.filter(r => r.dhikr !== deletedDhikr);

        if (state.currentDhikr === deletedDhikr) {
            state.currentDhikr = state.dhikrList[0] || '';
        }

        dhikrToDelete = null;
        saveState();
        closeModal(deleteDhikrConfirmModal);

        initializeUI();
        renderStats();
    });

    deleteDhikrNoButton.addEventListener('click', () => {
        dhikrToDelete = null;
        closeModal(deleteDhikrConfirmModal);
    });

    // --- Settings Management ---
    themeSelect.addEventListener('change', () => {
        state.settings.theme = themeSelect.value;
        applyTheme(state.settings.theme);
        saveState();
    });
    
    setGoalSaveButton.addEventListener('click', () => {
        if (!dhikrToEditGoal) return;

        const goal = parseInt(setGoalInput.value);
        if (goal > 0) {
            state.goals[dhikrToEditGoal] = goal;
        } else {
            delete state.goals[dhikrToEditGoal];
        }
        
        saveState();
        closeModal(setGoalModal);
        
        renderDhikrList();
        if (dhikrToEditGoal === state.currentDhikr) {
            updateProgressBar();
        }
    });

    // --- Bottom Controls Logic ---
    soundToggleButton.addEventListener('click', () => {
        state.settings.sound = !state.settings.sound;
        updateToggleButton(soundToggleButton, state.settings.sound, { on: ICONS.soundOn, off: ICONS.soundOff });
        saveState();
    });

    vibrationToggleButton.addEventListener('click', () => {
        state.settings.vibration = !state.settings.vibration;
        updateToggleButton(vibrationToggleButton, state.settings.vibration, { on: ICONS.vibrationOn, off: ICONS.vibrationOff });
        saveState();
    });
    
    ambientToggleButton.addEventListener('click', () => {
        state.settings.ambient = !state.settings.ambient;
        updateToggleButton(ambientToggleButton, state.settings.ambient, { on: ICONS.ambientOn, off: ICONS.ambientOff });
        if (state.settings.ambient) {
            const promise = ambientSound.play();
            if (promise !== undefined) {
                promise.catch(error => {
                    if (error.name !== 'NotAllowedError') console.error("Error playing ambient sound:", error);
                });
            }
        } else {
            ambientSound.pause();
        }
        saveState();
    });

    // --- Stats Logic ---
    const renderStats = () => {
        const selectedDhikr = statsDhikrSelect.value;
        const selectedPeriod = (document.querySelector('#stats-period-tabs .active') as HTMLElement).dataset.period;
        let total = 0;
        const today = new Date();
        
        if (selectedPeriod === 'daily') {
            const todayStr = getToday();
            total = state.stats[todayStr]?.[selectedDhikr] || 0;
        } else if (selectedPeriod === 'weekly') {
            for (let i = 0; i < 7; i++) {
                const date = new Date(today);
                date.setDate(today.getDate() - i);
                const dateStr = date.toISOString().split('T')[0];
                total += state.stats[dateStr]?.[selectedDhikr] || 0;
            }
        } else if (selectedPeriod === 'monthly') {
             for (let i = 0; i < 30; i++) {
                const date = new Date(today);
                date.setDate(today.getDate() - i);
                const dateStr = date.toISOString().split('T')[0];
                total += state.stats[dateStr]?.[selectedDhikr] || 0;
            }
        }

        statsDisplay.textContent = `الإجمالي: ${total}`;
        const goal = state.goals[selectedDhikr] || 0;
        if (goal > 0 && selectedPeriod === 'daily') {
            const percentage = Math.min((total / goal) * 100, 100);
            statsChartBar.style.width = `${percentage}%`;
            statsChartLabel.textContent = `${Math.round(percentage)}%`;
            statsGoalDisplay.textContent = `الهدف اليومي: ${goal}`;
            statsGoalDisplay.style.display = 'block';
        } else {
            statsChartBar.style.width = '0%';
            statsChartLabel.textContent = '';
            statsGoalDisplay.style.display = 'none';
        }
    };
    
    statsDhikrSelect.addEventListener('change', renderStats);
    statsPeriodTabs.addEventListener('click', (e) => {
        const target = e.target as HTMLElement;
        if (target.tagName === 'BUTTON') {
            statsPeriodTabs.querySelector('.active').classList.remove('active');
            target.classList.add('active');
            renderStats();
        }
    });

    // --- History Logic ---
    const renderHistory = () => {
        historyContent.innerHTML = '';
        const dates = Object.keys(state.stats).sort().reverse();

        if (dates.length === 0) {
            historyContent.innerHTML = `<p class="no-history-message">لا يوجد سجل لعرضه.</p>`;
            return;
        }

        dates.forEach(dateStr => {
            const dayData = state.stats[dateStr];
            const dhikrKeys = Object.keys(dayData).filter(k => k !== 'lastUpdated');

            if (!dayData || dhikrKeys.length === 0) return;

            const entryDiv = document.createElement('div');
            entryDiv.className = 'history-entry';
            const dateHeaderDiv = document.createElement('div');
            dateHeaderDiv.className = 'history-date-header';
            const dateH3 = document.createElement('h3');
            dateH3.className = 'history-date';
            const dateParts = dateStr.split('-').map(s => parseInt(s, 10));
            const dateObj = new Date(dateParts[0], dateParts[1] - 1, dateParts[2]);
            dateH3.textContent = dateObj.toLocaleDateString('ar-EG-u-nu-latn', { year: 'numeric', month: 'long', day: 'numeric' });
            dateHeaderDiv.appendChild(dateH3);

            if (dayData.lastUpdated) {
                const timeSpan = document.createElement('span');
                timeSpan.className = 'history-time';
                const timeObj = new Date(dayData.lastUpdated);
                timeSpan.textContent = timeObj.toLocaleTimeString('ar-EG-u-nu-latn', { hour: 'numeric', minute: '2-digit', hour12: true });
                dateHeaderDiv.appendChild(timeSpan);
            }

            const dhikrListUl = document.createElement('ul');
            dhikrListUl.className = 'history-dhikr-list';
            dhikrKeys.forEach(dhikr => {
                const count = dayData[dhikr];
                const listItem = document.createElement('li');
                listItem.className = 'history-dhikr-item';
                listItem.innerHTML = `<span class="dhikr-name">${dhikr}</span><span class="dhikr-count">${count}</span>`;
                dhikrListUl.appendChild(listItem);
            });

            entryDiv.appendChild(dateHeaderDiv);
            entryDiv.appendChild(dhikrListUl);
            historyContent.appendChild(entryDiv);
        });
    };

    // --- Vibration Pattern Logic ---
    const openVibrationPatternModal = (eventType: 'goalReached' | 'counterReset') => {
        editingVibrationEvent = eventType;
        const pattern = state.settings.vibrationPatterns[eventType] || VIBRATION_DEFAULTS[eventType];
        vibrationPatternInput.value = pattern.join(', ');
        vibrationPatternTitle.textContent = eventType === 'goalReached' ? 'نمط اهتزاز الهدف' : 'نمط اهتزاز التصفير';
        openModal(vibrationPatternModal);
    };

    const parseVibrationPattern = (input: string): number[] => input.split(',').map(s => parseInt(s.trim())).filter(n => !isNaN(n) && n >= 0);
    setGoalVibrationButton.addEventListener('click', () => openVibrationPatternModal('goalReached'));
    setResetVibrationButton.addEventListener('click', () => openVibrationPatternModal('counterReset'));
    testVibrationPatternButton.addEventListener('click', () => {
        const pattern = parseVibrationPattern(vibrationPatternInput.value);
        if (pattern.length > 0 && navigator.vibrate) navigator.vibrate(pattern);
    });
    saveVibrationPatternButton.addEventListener('click', () => {
        if (editingVibrationEvent) {
            state.settings.vibrationPatterns[editingVibrationEvent] = parseVibrationPattern(vibrationPatternInput.value);
            saveState();
            closeModal(vibrationPatternModal);
        }
    });
    resetVibrationPatternButton.addEventListener('click', () => {
        if (editingVibrationEvent) {
            const defaultPattern = VIBRATION_DEFAULTS[editingVibrationEvent];
            state.settings.vibrationPatterns[editingVibrationEvent] = defaultPattern;
            vibrationPatternInput.value = defaultPattern.join(', ');
            saveState();
            if (navigator.vibrate) navigator.vibrate(defaultPattern);
        }
    });

    // --- Gemini AI Functions ---
    const createAccordionItem = (title: string, content: string, deletable: boolean = true): HTMLElement => {
        const item = document.createElement('div');
        item.className = 'accordion-item';

        const header = document.createElement('button');
        header.className = 'accordion-header';
        
        const headerTitle = document.createElement('span');
        headerTitle.textContent = title;
        header.appendChild(headerTitle);

        if (deletable) {
            const deleteButton = document.createElement('button');
            deleteButton.className = 'delete-adhkar-button';
            deleteButton.innerHTML = ICONS.trash;
            deleteButton.setAttribute('aria-label', `حذف ${title}`);

            deleteButton.addEventListener('click', (e) => {
                e.stopPropagation(); 
                item.remove();
            });
            header.appendChild(deleteButton);
        }

        const contentDiv = document.createElement('div');
        contentDiv.className = 'accordion-content';
        const paragraph = document.createElement('p');
        paragraph.textContent = content;
        contentDiv.appendChild(paragraph);

        item.appendChild(header);
        item.appendChild(contentDiv);
        
        header.addEventListener('click', (e) => {
             const deleteBtn = header.querySelector('.delete-adhkar-button');
             if (!deleteBtn || (e.target !== deleteBtn && !deleteBtn.contains(e.target as Node))) {
                const currentContent = header.nextElementSibling as HTMLElement;
                header.classList.toggle('active');
                if (currentContent.style.maxHeight) {
                    currentContent.style.maxHeight = null;
                } else {
                    currentContent.style.maxHeight = currentContent.scrollHeight + "px";
                }
            }
        });

        return item;
    };

    const generateDhikrSuggestions = async () => {
        const theme = geminiPromptInput.value.trim();
        if (!theme) {
            geminiResultsContainer.textContent = 'الرجاء إدخال موضوع للبحث.';
            return;
        }
        geminiGenerateButton.disabled = true;
        geminiButtonText.style.display = 'none';
        geminiLoader.style.display = 'block';
        geminiResultsContainer.innerHTML = '';
        
        let contents: string, responseSchema: any;

        if (geminiContext === 'dhikr') {
            contents = `Generate 3 to 5 short, authentic dhikr or supplications in Arabic related to the theme: "${theme}". They should be suitable for repetition.`;
            responseSchema = {
                type: Type.OBJECT,
                properties: {
                    suggestions: {
                        type: Type.ARRAY,
                        description: "List of 3 to 5 short, authentic dhikr in Arabic.",
                        items: {
                            type: Type.STRING,
                            description: "A single dhikr phrase."
                        }
                    }
                }
            };
        } else { // context is 'adhkar'
            contents = `Generate 2 to 3 authentic supplications (dua) in Arabic related to the theme: "${theme}". For each one, provide a title in Arabic and the content of the supplication in Arabic.`;
            responseSchema = {
                type: Type.OBJECT,
                properties: {
                    suggestions: {
                        type: Type.ARRAY,
                        description: "List of 2 to 3 authentic supplications (dua) in Arabic.",
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                title: {
                                    type: Type.STRING,
                                    description: "A short, relevant title for the dua in Arabic."
                                },
                                content: {
                                    type: Type.STRING,
                                    description: "The full text of the dua in Arabic."
                                }
                            }
                        }
                    }
                }
            };
        }

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            const response = await ai.models.generateContent({
                model: "gemini-2.5-flash",
                contents: contents,
                config: {
                    responseMimeType: "application/json",
                    responseSchema: responseSchema
                }
            });
            
            // Robust JSON parsing
            let textResponse = response.text.trim();
            if (textResponse.startsWith('```json')) {
                textResponse = textResponse.slice(7, -3);
            } else if (textResponse.startsWith('```')) {
                 textResponse = textResponse.slice(3, -3);
            }

            const result = JSON.parse(textResponse);
            if (result.suggestions && result.suggestions.length > 0) {
                renderAiSuggestions(result.suggestions);
            } else {
                geminiResultsContainer.textContent = 'لم يتم العثور على اقتراحات. حاول موضوعًا آخر.';
            }
        } catch (error) {
            console.error("Error generating suggestions:", error);
            geminiResultsContainer.textContent = 'حدث خطأ أثناء توليد الاقتراحات. يرجى المحاولة مرة أخرى.';
        } finally {
            geminiGenerateButton.disabled = false;
            geminiButtonText.style.display = 'inline';
            geminiLoader.style.display = 'none';
        }
    };

    const renderAiSuggestions = (suggestions: any[]) => {
        geminiResultsContainer.innerHTML = '';
        suggestions.forEach(suggestion => {
            const item = document.createElement('div');
            item.className = 'gemini-result-item';
            const text = document.createElement('p');
            
            let dhikrText: string, contentForAdhkar: string;
            if (geminiContext === 'dhikr') {
                dhikrText = suggestion;
                text.textContent = dhikrText;
            } else { // adhkar context
                dhikrText = suggestion.title;
                contentForAdhkar = suggestion.content;
                text.innerHTML = `<strong>${suggestion.title}</strong><small>${suggestion.content.substring(0, 60)}...</small>`;
            }

            const addButton = document.createElement('button');
            addButton.textContent = 'إضافة';
            addButton.className = 'add-suggestion-button';

            if (geminiContext === 'dhikr' && state.dhikrList.includes(dhikrText)) {
                addButton.disabled = true;
                addButton.textContent = 'مُضاف';
            }
            
            addButton.onclick = () => {
                if (geminiContext === 'dhikr') {
                    if (!state.dhikrList.includes(dhikrText)) {
                        state.dhikrList.push(dhikrText);
                        populateStatsDhikrSelect();
                        renderDhikrList();
                        saveState();
                        addButton.disabled = true;
                        addButton.textContent = 'تمت الإضافة';
                    }
                } else { // adhkar context
                    const newAccordionItem = createAccordionItem(dhikrText, contentForAdhkar);
                    adhkarListContainer.appendChild(newAccordionItem);
                    newAccordionItem.scrollIntoView({ behavior: 'smooth', block: 'end' });
                    addButton.disabled = true;
                    addButton.textContent = 'تمت الإضافة';
                }
            };
            item.appendChild(text);
            item.appendChild(addButton);
            geminiResultsContainer.appendChild(item);
        });
    };

    // --- Reminders Logic ---
    const playNotificationSound = () => {
        const soundName = state.settings.notificationSound;
        if (soundName === 'none') return;

        const sound = notificationSounds[soundName];
        if (sound) {
            sound.currentTime = 0;
            const promise = sound.play();
            if (promise !== undefined) {
                promise.catch(error => {
                    if (error.name !== 'NotAllowedError') {
                        console.error("Error playing notification sound:", error);
                    }
                });
            }
        }
    };
    
    const updateRemindersPermissionStatus = () => {
        if (!remindersPermissionStatus) return;
        showHowToNotificationsButton.style.display = 'none'; // Hide by default

        if (!('Notification' in window)) {
            remindersPermissionStatus.textContent = 'متصفحك لا يدعم الإشعارات.';
            remindersPermissionStatus.className = 'setting-note danger-note';
            return;
        }

        switch (Notification.permission) {
            case 'granted':
                remindersPermissionStatus.textContent = 'الإشعارات مفعّلة وجاهزة للعمل.';
                remindersPermissionStatus.className = 'setting-note success-note';
                break;
            case 'denied':
                remindersPermissionStatus.textContent = 'الإشعارات محظورة. يرجى تفعيلها من إعدادات المتصفح.';
                remindersPermissionStatus.className = 'setting-note danger-note';
                showHowToNotificationsButton.style.display = 'block';
                break;
            case 'default':
                remindersPermissionStatus.textContent = 'سيتم طلب الإذن عند حفظ أول تذكير.';
                remindersPermissionStatus.className = 'setting-note';
                break;
        }
    };

    const renderRemindersList = () => {
        remindersList.innerHTML = '';
        if (state.reminders.length === 0) {
            remindersList.innerHTML = `<p class="no-history-message">لا توجد تذكيرات حاليًا.</p>`;
            return;
        }

        state.reminders.sort((a, b) => a.time.localeCompare(b.time)).forEach(reminder => {
            const item = document.createElement('div');
            item.className = 'reminder-item';

            const info = document.createElement('div');
            info.className = 'reminder-info';
            info.innerHTML = `
                <div class="reminder-dhikr">${reminder.dhikr}</div>
                <div class="reminder-time">${reminder.time}</div>
            `;

            const toggleLabel = document.createElement('label');
            toggleLabel.className = 'toggle-switch';
            const toggleInput = document.createElement('input');
            toggleInput.type = 'checkbox';
            toggleInput.checked = reminder.enabled;
            toggleInput.onchange = () => {
                reminder.enabled = toggleInput.checked;
                saveState();
            };
            const slider = document.createElement('span');
            slider.className = 'slider';
            toggleLabel.appendChild(toggleInput);
            toggleLabel.appendChild(slider);

            const deleteButton = document.createElement('button');
            deleteButton.className = 'delete-reminder-button';
            deleteButton.innerHTML = ICONS.trash;
            deleteButton.setAttribute('aria-label', `حذف تذكير ${reminder.dhikr}`);
            deleteButton.onclick = () => {
                reminderToDeleteId = reminder.id;
                openModal(deleteReminderConfirmModal);
            };

            item.appendChild(info);
            item.appendChild(toggleLabel);
            item.appendChild(deleteButton);
            remindersList.appendChild(item);
        });
    };

    addReminderButton.addEventListener('click', () => {
        reminderDhikrSelect.innerHTML = '';
        state.dhikrList.forEach(dhikr => {
            const option = document.createElement('option');
            option.value = dhikr;
            option.textContent = dhikr;
            reminderDhikrSelect.appendChild(option);
        });
        reminderTimeInput.value = new Date().toTimeString().substring(0, 5);
        openModal(addReminderModal);
    });

    saveReminderButton.addEventListener('click', () => {
        const dhikr = reminderDhikrSelect.value;
        const time = reminderTimeInput.value;
    
        if (!dhikr || !time) {
            return;
        }
    
        // Save the reminder immediately and close the modal for instant user feedback.
        state.reminders.push({
            id: Date.now().toString(),
            dhikr,
            time,
            enabled: true,
            lastTriggered: null
        });
        saveState();
        renderRemindersList();
        closeModal(addReminderModal);
    
        // Now, handle notification permissions in a non-blocking way.
        if ('Notification' in window) {
            // If permission is not determined, request it.
            if (Notification.permission === 'default') {
                Notification.requestPermission().then(permission => {
                    updateRemindersPermissionStatus(); // Update status text in the main reminders modal
                    if (permission === 'denied') {
                        // Use a timeout to ensure the alert doesn't block the UI thread
                        // while the modal is closing, providing a smoother experience.
                        setTimeout(() => {
                            alert('تم رفض إذن الإشعارات. لن تتمكن من تلقي التذكيرات إلا بعد تمكينها من إعدادات المتصفح.');
                        }, 500);
                    }
                });
            } else if (Notification.permission === 'denied') {
                // If permission is already denied, gently inform the user.
                setTimeout(() => {
                    alert('تم رفض إذن الإشعارات. لن تتمكن من تلقي التذكيرات إلا بعد تمكينها من إعدادات المتصفح.');
                }, 500);
            }
        } else {
            // If notifications aren't supported at all.
            setTimeout(() => {
                alert('للأسف، متصفحك لا يدعم خاصية الإشعارات.');
            }, 500);
        }
    });
    
    deleteReminderYesButton.addEventListener('click', () => {
        if (!reminderToDeleteId) return;
        state.reminders = state.reminders.filter(r => r.id !== reminderToDeleteId);
        reminderToDeleteId = null;
        saveState();
        renderRemindersList();
        closeModal(deleteReminderConfirmModal);
    });

    deleteReminderNoButton.addEventListener('click', () => closeModal(deleteReminderConfirmModal));

    const checkReminders = () => {
        if (!('Notification' in window) || Notification.permission !== 'granted') {
            return;
        }

        const now = new Date();
        const todayStr = getToday();
        let stateChanged = false;

        state.reminders.forEach(reminder => {
            // Skip if disabled or already triggered today
            if (!reminder.enabled || reminder.lastTriggered === todayStr) {
                return;
            }

            const [hours, minutes] = reminder.time.split(':').map(Number);
            
            // Create a Date object for today's reminder time
            const reminderDate = new Date();
            reminderDate.setHours(hours, minutes, 0, 0);

            // Check if the reminder time for today has passed and it hasn't been triggered
            if (reminderDate <= now) {
                 new Notification('حان وقت الذكر', {
                    body: `لا تنس وردك: ${reminder.dhikr}`,
                    tag: `reminder-${reminder.id}`
                });
                playNotificationSound();
                reminder.lastTriggered = todayStr;
                stateChanged = true;
            }
        });

        if (stateChanged) {
            saveState();
        }
    };


    // --- Main Event Listeners ---
    counterWrapper.addEventListener('click', incrementCounter);
    counterWrapper.addEventListener('touchstart', (e) => {
        e.preventDefault();
        incrementCounter(e);
    }, { passive: false });
    resetButton.addEventListener('click', (e) => {
        e.stopPropagation();
        openModal(resetConfirmModal);
    });
    resetConfirmYesButton.addEventListener('click', () => {
        resetCounter();
        closeModal(resetConfirmModal);
    });
    resetConfirmNoButton.addEventListener('click', () => closeModal(resetConfirmModal));
    
    aiSuggestButton.addEventListener('click', () => {
        geminiContext = 'dhikr';
        geminiModalTitle.textContent = 'اقتراح ذكر بالذكاء الاصطناعي';
        geminiPromptInput.placeholder = 'اكتب الموضوع هنا... (مثال: للرزق)';
        geminiPromptInput.value = '';
        geminiResultsContainer.innerHTML = '';
        openModal(geminiModal);
    });

    aiSuggestAdhkarButton.addEventListener('click', () => {
        geminiContext = 'adhkar';
        geminiModalTitle.textContent = 'اقتراح دعاء بالذكاء الاصطناعي';
        geminiPromptInput.placeholder = 'اكتب الموضوع هنا... (مثال: دعاء السفر)';
        geminiPromptInput.value = '';
        geminiResultsContainer.innerHTML = '';
        openModal(geminiModal);
    });

    geminiGenerateButton.addEventListener('click', generateDhikrSuggestions);
    
    showHowToNotificationsButton.addEventListener('click', () => {
        openModal(howToNotificationsModal);
    });

    notificationSoundSelect.addEventListener('change', () => {
        state.settings.notificationSound = notificationSoundSelect.value;
        playNotificationSound(); // Play a preview
        saveState();
    });

    vibrationIntensitySlider.addEventListener('input', () => {
        const intensity = parseInt(vibrationIntensitySlider.value, 10);
        state.settings.vibrationIntensity = intensity;
        if (intensity > 0) {
             navigator.vibrate?.(intensity);
        }
        saveState();
    });

    // --- Initialization ---
    loadState();
    initializeUI();
    checkReminders(); // Run once on load to catch up.
    setInterval(checkReminders, 30000); // Check every 30 seconds.
    setInterval(saveState, 30000); // Auto-save state every 30 seconds for robustness.
});
