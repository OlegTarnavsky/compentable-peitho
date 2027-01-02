(function () {
  'use strict';

  /* ==========================================================================
     1. INLINE SVG ICON PATHS (PEITHO 24x24 STROKE GEOMETRY)
     ========================================================================== */
  const ICONS = {
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M2.5 12h2M19.5 12h2M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
    history: '<path d="M3.5 12a8.5 8.5 0 1 0 2.5-6"/><path d="M3.5 4.5v3.5H7"/><path d="M12 7.5V12l3 2"/>',
    future: '<path d="M3.5 11.5L20.5 4.5l-5.5 15-3.2-5.8L3.5 11.5z"/><path d="M20.5 4.5l-8.7 9.2"/>',
    repeat: '<path d="M17 3l3 3-3 3"/><path d="M4 11V9a3 3 0 0 1 3-3h13"/><path d="M7 21l-3-3 3-3"/><path d="M20 13v2a3 3 0 0 1-3 3H4"/>',
    activity: '<path d="M3 12h3.5l2.5-6 4 12 2.5-6H21"/>',
    checkCheck: '<path d="M3.5 12.5l4 4L16 8"/><path d="M9.5 12.5l4 4L22 8"/>',
    hourglass: '<path d="M6.5 4h11M6.5 20h11"/><path d="M8 4v3.5c0 1.6 1.2 2.8 4 4.5 2.8-1.7 4-2.9 4-4.5V4"/><path d="M8 20v-3.5c0-1.6 1.2-2.8 4-4.5 2.8 1.7 4 2.9 4 4.5V20"/>',
    gripH: '<circle cx="8" cy="9.5" r="1"/><circle cx="12" cy="9.5" r="1"/><circle cx="16" cy="9.5" r="1"/><circle cx="8" cy="14.5" r="1"/><circle cx="12" cy="14.5" r="1"/><circle cx="16" cy="14.5" r="1"/>',
    gripV: '<circle cx="9.5" cy="8" r="1"/><circle cx="14.5" cy="8" r="1"/><circle cx="9.5" cy="12" r="1"/><circle cx="14.5" cy="12" r="1"/><circle cx="9.5" cy="16" r="1"/><circle cx="14.5" cy="16" r="1"/>',
    chevUp: '<path d="M6 15l6-6 6 6"/>',
    chevDown: '<path d="M6 9l6 6 6-6"/>',
    expand: '<path d="M15 4h5v5"/><path d="M20 4l-6 6"/><path d="M9 20H4v-5"/><path d="M4 20l6-6"/>',
    volume: '<path d="M11 5L6.5 9H3.5v6h3L11 19V5z"/><path d="M15.2 8.8a4.5 4.5 0 0 1 0 6.4"/><path d="M18 6a8.5 8.5 0 0 1 0 12"/>',
    eye: '<path d="M2.2 12S5.5 5.5 12 5.5 21.8 12 21.8 12 18.5 18.5 12 18.5 2.2 12 2.2 12z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff: '<path d="M10.6 5.7A9.8 9.8 0 0 1 12 5.5c6.5 0 9.8 6.5 9.8 6.5a13.4 13.4 0 0 1-2.1 3"/><path d="M6.4 6.5C3.8 8.3 2.2 12 2.2 12s3.3 6.5 9.8 6.5c1.9 0 3.6-.5 5-1.3"/><path d="M3 3l18 18"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
    sparkle: '<path d="M12 4l2.1 5.9L20 12l-5.9 2.1L12 20l-2.1-5.9L4 12l5.9-2.1z"/>',
    sparkleOff: '<path d="M12 4l1.8 5.1M20 12l-4.2 1.5M12 20l-2.1-5.9L4 12l4.4-1.6"/><path d="M3 3l18 18"/>',
    usage: '<path d="M4 6h16M4 12h10M4 18h14"/>',
    usageOff: '<path d="M4 6h16M4 12h5M13 12h1M4 18h10"/><path d="M3 3l18 18"/>',
    link: '<path d="M10 13.5a4 4 0 0 0 5.7 0l2.3-2.3a4 4 0 0 0-5.7-5.7l-1.3 1.3"/><path d="M14 10.5a4 4 0 0 0-5.7 0L6 12.8a4 4 0 0 0 5.7 5.7l1.3-1.3"/>',
    ban: '<circle cx="12" cy="12" r="8.5"/><path d="M6.2 6.2l11.6 11.6"/>',
    bolt: '<path d="M13 3L5.5 13.5H12L11 21l7.5-10.5H12z"/>',
    waves: '<path d="M3 9.5c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M3 15c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>',
    chevBackDouble: '<path d="M11 6.5L5.5 12 11 17.5"/><path d="M18 6.5L12.5 12 18 17.5"/>',
    swatches: '<circle cx="8" cy="9" r="2.2"/><circle cx="16" cy="9" r="2.2"/><circle cx="12" cy="16" r="2.2"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
    swap: '<path d="M7 16V4m0 0L3.5 7.5M7 4l3.5 3.5"/><path d="M17 8v12m0 0l3.5-3.5M17 20l-3.5-3.5"/>'
  };

  function iconSvg(name, size = 15, strokeWidth = 1.9) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
  }

  /* ==========================================================================
     2. GRAMMAR DATA MODEL (ALL 12 TENSES + PER-SUBJECT EXPANSION)
     ========================================================================== */
  const ROWS = {
    past: {
      id: 'past',
      title: 'Past',
      ru: 'Прошедшее',
      hint: 'В прошлом',
      icon: 'history',
      tileCls: 'tile-amber',
      tagCls: 'tag-amber',
      dotColor: 'var(--warning)'
    },
    present: {
      id: 'present',
      title: 'Present',
      ru: 'Настоящее',
      hint: 'Сейчас / вообще',
      icon: 'sun',
      tileCls: 'tile-emerald',
      tagCls: 'tag-green',
      dotColor: 'var(--success)'
    },
    future: {
      id: 'future',
      title: 'Future',
      ru: 'Будущее',
      hint: 'В будущем',
      icon: 'future',
      tileCls: 'tile-blue',
      tagCls: 'tag-blue',
      dotColor: 'var(--accent)'
    }
  };

  const COLS = {
    simple: {
      id: 'simple',
      title: 'Simple',
      ru: 'Простое',
      hint: 'Факт, привычка, регулярность',
      icon: 'repeat',
      tileCls: 'tile-blue',
      tagCls: 'tag-blue',
      svgColor: 'var(--accent)'
    },
    continuous: {
      id: 'continuous',
      title: 'Continuous',
      ru: 'Длительное',
      hint: 'Процесс в конкретный момент',
      icon: 'activity',
      tileCls: 'tile-violet',
      tagCls: 'tag-violet',
      svgColor: 'var(--violet)'
    },
    perfect: {
      id: 'perfect',
      title: 'Perfect',
      ru: 'Совершённое',
      hint: 'Результат к моменту времени',
      icon: 'checkCheck',
      tileCls: 'tile-emerald',
      tagCls: 'tag-green',
      svgColor: 'var(--success)'
    },
    perfect_continuous: {
      id: 'perfect_continuous',
      title: 'Perfect Continuous',
      ru: 'Длит.-совершённое',
      hint: 'Сколько длится к моменту',
      icon: 'hourglass',
      tileCls: 'tile-amber',
      tagCls: 'tag-amber',
      svgColor: 'var(--warning)'
    }
  };

  const CELL_USAGE = {
    'past:simple': 'V2 / did',
    'present:simple': 'V / Vs · do / does',
    'future:simple': 'will + V',
    'past:continuous': 'was / were + Ving',
    'present:continuous': 'am / is / are + Ving',
    'future:continuous': 'will be + Ving',
    'past:perfect': 'had + V3',
    'present:perfect': 'have / has + V3',
    'future:perfect': 'will have + V3',
    'past:perfect_continuous': 'had been + Ving',
    'present:perfect_continuous': 'have / has been + Ving',
    'future:perfect_continuous': 'will have been + Ving'
  };

  const CELLS = {
    'present:simple': {
      shortRu: 'Факт, привычка, расписание',
      whenToUse: [
        'Регулярные действия, привычки и рутина.',
        'Общеизвестные факты и постоянные состояния.',
        'Расписание транспорта, уроков, событий.'
      ],
      markers: ['always', 'usually', 'often', 'every day'],
      pos: {
        formula: '<span class="verb-hl">V / V<u class="s3">s</u></span>',
        examples: [
          { html: 'I/we/you/they <span class="verb-hl">live</span> in Moscow.', speak: 'I live in Moscow.' },
          { html: 'He/she/it <span class="verb-hl">live<u class="s3">s</u></span> in Moscow.', speak: 'He lives in Moscow.' },
          { html: '<i>to be:</i> I <span class="verb-hl">am</span>, he <span class="verb-hl">i<u class="s3">s</u></span>, they <span class="verb-hl">are</span> at home.', speak: 'I am at home. He is at home. They are at home.' }
        ]
      },
      neg: {
        formula: '<span class="neg-hl">don\'t / doe<u class="s3">s</u>n\'t</span> + <span class="verb-hl">V</span>',
        examples: [
          { html: 'I/we/you/they <span class="neg-hl">don\'t</span> <span class="verb-hl">live</span> in Moscow.', speak: 'They do not live in Moscow.' },
          { html: 'He/she/it <span class="neg-hl">doe<u class="s3">s</u>n\'t</span> <span class="verb-hl">live</span> in Moscow.', speak: 'She does not live in Moscow.' },
          { html: '<i>to be:</i> She <span class="verb-hl">i<u class="s3">s</u></span> <span class="neg-hl">not</span> at home.', speak: 'She is not at home.' }
        ]
      },
      que: {
        formula: '<span class="aux-hl">Do / Doe<u class="s3">s</u></span> + S <span class="who">(subject)</span> + <span class="verb-hl">V</span>?',
        examples: [
          { html: '<span class="aux-hl">Do</span> I/we/you/they <span class="verb-hl">live</span> in Moscow?', speak: 'Do you live in Moscow?' },
          { html: '<span class="aux-hl">Doe<u class="s3">s</u></span> he/she/it <span class="verb-hl">live</span> in Moscow?', speak: 'Does he live in Moscow?' },
          { html: '<i>to be:</i> <span class="verb-hl">Are</span> you at home?', speak: 'Are you at home?' }
        ]
      }
    },

    'present:continuous': {
      shortRu: 'Процесс прямо сейчас',
      whenToUse: [
        'Действие происходит прямо в момент речи.',
        'Временная ситуация вокруг настоящего момента.',
        'Личные запланированные договорённости на ближайшее будущее.'
      ],
      markers: ['now', 'at the moment', 'currently', 'look!'],
      pos: {
        formula: '<span class="aux-hl">am / i<u class="s3">s</u> / are</span> + <span class="verb-hl">Ving</span>',
        examples: [
          { html: 'I <span class="aux-hl">am</span> <span class="verb-hl">living</span> in Moscow now.', speak: 'I am living in Moscow now.' },
          { html: 'We/you/they <span class="aux-hl">are</span> <span class="verb-hl">living</span> in Moscow now.', speak: 'We are living in Moscow now.' },
          { html: 'He/she/it <span class="aux-hl">i<u class="s3">s</u></span> <span class="verb-hl">living</span> in Moscow now.', speak: 'He is living in Moscow now.' }
        ]
      },
      neg: {
        formula: '<span class="aux-hl">am / i<u class="s3">s</u> / are</span> <span class="neg-hl">not</span> + <span class="verb-hl">Ving</span>',
        examples: [
          { html: 'I <span class="aux-hl">am</span> <span class="neg-hl">not</span> <span class="verb-hl">living</span> in Moscow now.', speak: 'I am not living in Moscow now.' },
          { html: 'We/you/they <span class="aux-hl">are</span> <span class="neg-hl">not</span> <span class="verb-hl">living</span> in Moscow now.', speak: 'They are not living in Moscow now.' },
          { html: 'He/she/it <span class="aux-hl">i<u class="s3">s</u></span> <span class="neg-hl">not</span> <span class="verb-hl">living</span> in Moscow now.', speak: 'He is not living in Moscow now.' }
        ]
      },
      que: {
        formula: '<span class="aux-hl">Am / I<u class="s3">s</u> / Are</span> + S <span class="who">(subject)</span> + <span class="verb-hl">Ving</span>?',
        examples: [
          { html: '<span class="aux-hl">Am</span> I <span class="verb-hl">living</span> in Moscow now?', speak: 'Am I living in Moscow now?' },
          { html: '<span class="aux-hl">Are</span> we/you/they <span class="verb-hl">living</span> in Moscow now?', speak: 'Are you living in Moscow now?' },
          { html: '<span class="aux-hl">I<u class="s3">s</u></span> he/she/it <span class="verb-hl">living</span> in Moscow now?', speak: 'Is she living in Moscow now?' }
        ]
      }
    },

    'present:perfect': {
      shortRu: 'Опыт или результат к сейчас',
      whenToUse: [
        'Действие завершилось, но важен его результат в настоящем.',
        'Жизненный опыт без указания точного времени в прошлом.',
        'Период времени ещё не закончился (today, this week).'
      ],
      markers: ['already', 'just', 'yet', 'ever / never'],
      pos: {
        formula: '<span class="aux-hl">have / ha<u class="s3">s</u></span> + <span class="verb-hl">Ved / V3</span>',
        examples: [
          { html: 'I/we/you/they <span class="aux-hl">have</span> <span class="verb-hl">lived</span> in Moscow.', speak: 'We have lived in Moscow.' },
          { html: 'He/she/it <span class="aux-hl">ha<u class="s3">s</u></span> <span class="verb-hl">lived</span> in Moscow.', speak: 'She has lived in Moscow.' }
        ]
      },
      neg: {
        formula: '<span class="aux-hl">have / ha<u class="s3">s</u></span> <span class="neg-hl">not</span> + <span class="verb-hl">Ved / V3</span>',
        examples: [
          { html: 'I/we/you/they <span class="aux-hl">have</span> <span class="neg-hl">not</span> <span class="verb-hl">lived</span> in Moscow.', speak: 'They have not lived in Moscow.' },
          { html: 'He/she/it <span class="aux-hl">ha<u class="s3">s</u></span> <span class="neg-hl">not</span> <span class="verb-hl">lived</span> in Moscow.', speak: 'He has not lived in Moscow.' }
        ]
      },
      que: {
        formula: '<span class="aux-hl">Have / Ha<u class="s3">s</u></span> + S <span class="who">(subject)</span> + <span class="verb-hl">Ved / V3</span>?',
        examples: [
          { html: '<span class="aux-hl">Have</span> I/we/you/they <span class="verb-hl">lived</span> in Moscow?', speak: 'Have you lived in Moscow?' },
          { html: '<span class="aux-hl">Ha<u class="s3">s</u></span> he/she/it <span class="verb-hl">lived</span> in Moscow?', speak: 'Has he lived in Moscow?' }
        ]
      }
    },

    'present:perfect_continuous': {
      shortRu: 'Длится с прошлого до сейчас',
      whenToUse: [
        'Действие началось в прошлом и продолжается до сих пор (акцент на длительности).',
        'Только что завершённый процесс, следы которого видны сейчас.'
      ],
      markers: ['for 3 years', 'since 2023', 'all day', 'how long'],
      pos: {
        formula: '<span class="aux-hl">have / ha<u class="s3">s</u> been</span> + <span class="verb-hl">Ving</span>',
        examples: [
          { html: 'I/we/you/they <span class="aux-hl">have been</span> <span class="verb-hl">living</span> in Moscow for 3 years.', speak: 'I have been living in Moscow for 3 years.' },
          { html: 'He/she/it <span class="aux-hl">ha<u class="s3">s</u> been</span> <span class="verb-hl">living</span> in Moscow for 3 years.', speak: 'She has been living in Moscow for 3 years.' }
        ]
      },
      neg: {
        formula: '<span class="aux-hl">have / ha<u class="s3">s</u></span> <span class="neg-hl">not</span> <span class="aux-hl">been</span> + <span class="verb-hl">Ving</span>',
        examples: [
          { html: 'I/we/you/they <span class="aux-hl">have</span> <span class="neg-hl">not</span> <span class="aux-hl">been</span> <span class="verb-hl">living</span> in Moscow for 3 years.', speak: 'They have not been living in Moscow for 3 years.' },
          { html: 'He/she/it <span class="aux-hl">ha<u class="s3">s</u></span> <span class="neg-hl">not</span> <span class="aux-hl">been</span> <span class="verb-hl">living</span> in Moscow for 3 years.', speak: 'He has not been living in Moscow for 3 years.' }
        ]
      },
      que: {
        formula: '<span class="aux-hl">Have / Ha<u class="s3">s</u></span> + S <span class="who">(subject)</span> + <span class="aux-hl">been</span> + <span class="verb-hl">Ving</span>?',
        examples: [
          { html: '<span class="aux-hl">Have</span> I/we/you/they <span class="aux-hl">been</span> <span class="verb-hl">living</span> in Moscow for 3 years?', speak: 'Have you been living in Moscow for 3 years?' },
          { html: '<span class="aux-hl">Ha<u class="s3">s</u></span> he/she/it <span class="aux-hl">been</span> <span class="verb-hl">living</span> in Moscow for 3 years?', speak: 'Has he been living in Moscow for 3 years?' }
        ]
      }
    },

    'past:simple': {
      shortRu: 'Завершённый факт в прошлом',
      whenToUse: [
        'Однократное завершённое действие в прошлом с понятным временем.',
        'Последовательность событий в прошлом (пришёл, увидел, победил).'
      ],
      markers: ['yesterday', 'last year', '2 days ago', 'in 2020'],
      pos: {
        formula: '<span class="verb-hl">Ved / V2</span>',
        examples: [
          { html: 'I/he/she/it/we/you/they <span class="verb-hl">moved</span> to Moscow last year.', speak: 'They moved to Moscow last year.' },
          { html: '<i>to be:</i> I <span class="verb-hl">was</span>, they <span class="verb-hl">were</span> at home.', speak: 'I was at home. They were at home.' }
        ]
      },
      neg: {
        formula: '<span class="neg-hl">did not</span> + <span class="verb-hl">V</span>',
        examples: [
          { html: 'I/he/she/it/we/you/they <span class="neg-hl">did not</span> <span class="verb-hl">move</span> to Moscow last year.', speak: 'He did not move to Moscow last year.' },
          { html: '<i>to be:</i> He <span class="verb-hl">was</span> <span class="neg-hl">not</span> at home.', speak: 'He was not at home.' }
        ]
      },
      que: {
        formula: '<span class="aux-hl">Did</span> + S <span class="who">(subject)</span> + <span class="verb-hl">V</span>?',
        examples: [
          { html: '<span class="aux-hl">Did</span> I/he/she/it/we/you/they <span class="verb-hl">move</span> to Moscow last year?', speak: 'Did they move to Moscow last year?' },
          { html: '<i>to be:</i> <span class="verb-hl">Were</span> you at home?', speak: 'Were you at home?' }
        ]
      }
    },

    'past:continuous': {
      shortRu: 'Процесс в момент в прошлом',
      whenToUse: [
        'Действие шло в конкретный момент в прошлом (в 5 вечера вчера).',
        'Фоновый процесс, который прервало короткое событие (Past Simple).'
      ],
      markers: ['at 5 pm yesterday', 'while', 'when', 'all evening'],
      pos: {
        formula: '<span class="aux-hl">was / were</span> + <span class="verb-hl">Ving</span>',
        examples: [
          { html: 'I/he/she/it <span class="aux-hl">was</span> <span class="verb-hl">flying</span> to Moscow.', speak: 'I was flying to Moscow.' },
          { html: 'We/you/they <span class="aux-hl">were</span> <span class="verb-hl">flying</span> to Moscow.', speak: 'We were flying to Moscow.' }
        ]
      },
      neg: {
        formula: '<span class="aux-hl">was / were</span> <span class="neg-hl">not</span> + <span class="verb-hl">Ving</span>',
        examples: [
          { html: 'I/he/she/it <span class="aux-hl">was</span> <span class="neg-hl">not</span> <span class="verb-hl">flying</span> to Moscow.', speak: 'She was not flying to Moscow.' },
          { html: 'We/you/they <span class="aux-hl">were</span> <span class="neg-hl">not</span> <span class="verb-hl">flying</span> to Moscow.', speak: 'They were not flying to Moscow.' }
        ]
      },
      que: {
        formula: '<span class="aux-hl">Was / Were</span> + S <span class="who">(subject)</span> + <span class="verb-hl">Ving</span>?',
        examples: [
          { html: '<span class="aux-hl">Was</span> I/he/she/it <span class="verb-hl">flying</span> to Moscow?', speak: 'Was he flying to Moscow?' },
          { html: '<span class="aux-hl">Were</span> we/you/they <span class="verb-hl">flying</span> to Moscow?', speak: 'Were you flying to Moscow?' }
        ]
      }
    },

    'past:perfect': {
      shortRu: 'Случилось раньше другого события',
      whenToUse: [
        'Действие завершилось ДО другого события или момента в прошлом («предпрошедшее»).',
        'Объясняет причину ситуации в прошлом.'
      ],
      markers: ['before', 'by the time', 'already', 'after'],
      pos: {
        formula: '<span class="aux-hl">had</span> + <span class="verb-hl">Ved / V3</span>',
        examples: [
          { html: 'I/he/she/it/we/you/they <span class="aux-hl">had</span> <span class="verb-hl">found</span> a flat before we arrived in Moscow.', speak: 'They had found a flat before we arrived in Moscow.' }
        ]
      },
      neg: {
        formula: '<span class="aux-hl">had</span> <span class="neg-hl">not</span> + <span class="verb-hl">Ved / V3</span>',
        examples: [
          { html: 'I/he/she/it/we/you/they <span class="aux-hl">had</span> <span class="neg-hl">not</span> <span class="verb-hl">found</span> a flat before we arrived in Moscow.', speak: 'They had not found a flat before we arrived in Moscow.' }
        ]
      },
      que: {
        formula: '<span class="aux-hl">Had</span> + S <span class="who">(subject)</span> + <span class="verb-hl">Ved / V3</span>?',
        examples: [
          { html: '<span class="aux-hl">Had</span> I/he/she/it/we/you/they <span class="verb-hl">found</span> a flat before we arrived in Moscow?', speak: 'Had they found a flat before we arrived in Moscow?' }
        ]
      }
    },

    'past:perfect_continuous': {
      shortRu: 'Длилось до момента в прошлом',
      whenToUse: [
        'Показывает, как долго шёл процесс до другого события в прошлом.',
        'Акцентирует длительность, а не просто факт завершения.'
      ],
      markers: ['for ... before', 'since', 'all morning before'],
      pos: {
        formula: '<span class="aux-hl">had been</span> + <span class="verb-hl">Ving</span>',
        examples: [
          { html: 'I/he/she/it/we/you/they <span class="aux-hl">had been</span> <span class="verb-hl">living</span> in Moscow for 3 years before you arrived.', speak: 'They had been living in Moscow for 3 years before you arrived.' }
        ]
      },
      neg: {
        formula: '<span class="aux-hl">had</span> <span class="neg-hl">not</span> <span class="aux-hl">been</span> + <span class="verb-hl">Ving</span>',
        examples: [
          { html: 'I/he/she/it/we/you/they <span class="aux-hl">had</span> <span class="neg-hl">not</span> <span class="aux-hl">been</span> <span class="verb-hl">living</span> in Moscow for 3 years before you arrived.', speak: 'They had not been living in Moscow for 3 years before you arrived.' }
        ]
      },
      que: {
        formula: '<span class="aux-hl">Had</span> + S <span class="who">(subject)</span> + <span class="aux-hl">been</span> + <span class="verb-hl">Ving</span>?',
        examples: [
          { html: '<span class="aux-hl">Had</span> I/he/she/it/we/you/they <span class="aux-hl">been</span> <span class="verb-hl">living</span> in Moscow for 3 years before you arrived?', speak: 'Had they been living in Moscow for 3 years before you arrived?' }
        ]
      }
    },

    'future:simple': {
      shortRu: 'Спонтанное решение, прогноз',
      whenToUse: [
        'Решение принято прямо в момент речи.',
        'Обещания, предложения помощи и общие прогнозы о будущем.'
      ],
      markers: ['soon', 'tomorrow', 'next week', 'I think'],
      pos: {
        formula: '<span class="aux-hl">will</span> + <span class="verb-hl">V</span>',
        examples: [
          { html: 'I/he/she/it/we/you/they <span class="aux-hl">will</span> <span class="verb-hl">move</span> to Moscow soon.', speak: 'We will move to Moscow soon.' }
        ]
      },
      neg: {
        formula: '<span class="aux-hl">will</span> <span class="neg-hl">not</span> + <span class="verb-hl">V</span>',
        examples: [
          { html: 'I/he/she/it/we/you/they <span class="aux-hl">will</span> <span class="neg-hl">not</span> <span class="verb-hl">move</span> to Moscow soon.', speak: 'They will not move to Moscow soon.' }
        ]
      },
      que: {
        formula: '<span class="aux-hl">Will</span> + S <span class="who">(subject)</span> + <span class="verb-hl">V</span>?',
        examples: [
          { html: '<span class="aux-hl">Will</span> I/he/she/it/we/you/they <span class="verb-hl">move</span> to Moscow soon?', speak: 'Will you move to Moscow soon?' }
        ]
      }
    },

    'future:continuous': {
      shortRu: 'Процесс в момент в будущем',
      whenToUse: [
        'Действие будет в самом разгаре в определённое время в будущем.',
        'Вежливый вопрос о планах собеседника.'
      ],
      markers: ['this time tomorrow', 'at 6 pm tomorrow', 'all day'],
      pos: {
        formula: '<span class="aux-hl">will be</span> + <span class="verb-hl">Ving</span>',
        examples: [
          { html: 'This time tomorrow I/he/she/it/we/you/they <span class="aux-hl">will be</span> <span class="verb-hl">flying</span> to Moscow.', speak: 'This time tomorrow we will be flying to Moscow.' }
        ]
      },
      neg: {
        formula: '<span class="aux-hl">will</span> <span class="neg-hl">not</span> <span class="aux-hl">be</span> + <span class="verb-hl">Ving</span>',
        examples: [
          { html: 'This time tomorrow I/he/she/it/we/you/they <span class="aux-hl">will</span> <span class="neg-hl">not</span> <span class="aux-hl">be</span> <span class="verb-hl">flying</span> to Moscow.', speak: 'This time tomorrow they will not be flying to Moscow.' }
        ]
      },
      que: {
        formula: '<span class="aux-hl">Will</span> + S <span class="who">(subject)</span> + <span class="aux-hl">be</span> + <span class="verb-hl">Ving</span>?',
        examples: [
          { html: '<span class="aux-hl">Will</span> I/he/she/it/we/you/they <span class="aux-hl">be</span> <span class="verb-hl">flying</span> to Moscow this time tomorrow?', speak: 'Will you be flying to Moscow this time tomorrow?' }
        ]
      }
    },

    'future:perfect': {
      shortRu: 'Будет готово к дедлайну',
      whenToUse: [
        'Действие уже завершится к конкретному сроку в будущем (дедлайн).',
        'Подведение итогов будущего момента.'
      ],
      markers: ['by next month', 'by 5 pm', 'before Friday'],
      pos: {
        formula: '<span class="aux-hl">will have</span> + <span class="verb-hl">Ved / V3</span>',
        examples: [
          { html: 'I/he/she/it/we/you/they <span class="aux-hl">will have</span> <span class="verb-hl">moved</span> to Moscow by next month.', speak: 'They will have moved to Moscow by next month.' }
        ]
      },
      neg: {
        formula: '<span class="aux-hl">will</span> <span class="neg-hl">not</span> <span class="aux-hl">have</span> + <span class="verb-hl">Ved / V3</span>',
        examples: [
          { html: 'I/he/she/it/we/you/they <span class="aux-hl">will</span> <span class="neg-hl">not</span> <span class="aux-hl">have</span> <span class="verb-hl">moved</span> to Moscow by next month.', speak: 'They will not have moved to Moscow by next month.' }
        ]
      },
      que: {
        formula: '<span class="aux-hl">Will</span> + S <span class="who">(subject)</span> + <span class="aux-hl">have</span> + <span class="verb-hl">Ved / V3</span>?',
        examples: [
          { html: '<span class="aux-hl">Will</span> I/he/she/it/we/you/they <span class="aux-hl">have</span> <span class="verb-hl">moved</span> to Moscow by next month?', speak: 'Will they have moved to Moscow by next month?' }
        ]
      }
    },

    'future:perfect_continuous': {
      shortRu: 'Стаж процесса к будущей дате',
      whenToUse: [
        'Показывает, сколько времени будет длиться действие к определённой дате в будущем.'
      ],
      markers: ['for 3 years by...', 'by next month', 'for ... by then'],
      pos: {
        formula: '<span class="aux-hl">will have been</span> + <span class="verb-hl">Ving</span>',
        examples: [
          { html: 'I/he/she/it/we/you/they <span class="aux-hl">will have been</span> <span class="verb-hl">living</span> in Moscow for 3 years by next month.', speak: 'They will have been living in Moscow for 3 years by next month.' }
        ]
      },
      neg: {
        formula: '<span class="aux-hl">will</span> <span class="neg-hl">not</span> <span class="aux-hl">have been</span> + <span class="verb-hl">Ving</span>',
        examples: [
          { html: 'I/he/she/it/we/you/they <span class="aux-hl">will</span> <span class="neg-hl">not</span> <span class="aux-hl">have been</span> <span class="verb-hl">living</span> in Moscow for 3 years by next month.', speak: 'They will not have been living in Moscow for 3 years by next month.' }
        ]
      },
      que: {
        formula: '<span class="aux-hl">Will</span> + S <span class="who">(subject)</span> + <span class="aux-hl">have been</span> + <span class="verb-hl">Ving</span>?',
        examples: [
          { html: '<span class="aux-hl">Will</span> I/he/she/it/we/you/they <span class="aux-hl">have been</span> <span class="verb-hl">living</span> in Moscow for 3 years by next month?', speak: 'Will they have been living in Moscow for 3 years by next month?' }
        ]
      }
    }
  };

  // Expand subject groups cleanly: I -> he/she/it -> we/you/they
  (function expandSubjects() {
    const RE = /I\/he\/she\/it\/we\/you\/they|I\/we\/you\/they|I\/he\/she\/it|He\/she\/it|he\/she\/it|We\/you\/they|we\/you\/they|\bI(?= <)/;
    const plain = h => h.replace(/<i>to be:<\/i>/, '').replace(/<[^>]+>/g, '')
      .replace(/he\/she\/it/g, 'he').replace(/He\/she\/it/g, 'He')
      .replace(/we\/you\/they/g, 'we').replace(/We\/you\/they/g, 'We').trim();
    const make = (html, order) => ({ html, speak: plain(html), order });
    const be = (subj, verb, order) => make(`<i>to be:</i> <b class="subj">${subj}</b> <span class="verb-hl">${verb}</span> at home.`, order);

    Object.entries(CELLS).forEach(([key, cell]) => ['pos', 'neg', 'que'].forEach(form => {
      const main = [], toBe = [];
      cell[form].examples.forEach(ex => {
        if (ex.html.includes('<i>to be:</i>')) {
          if (form !== 'pos') return toBe.push(ex);
          const past = key.startsWith('past');
          return toBe.push(
            be('I', past ? 'was' : 'am', 0),
            be('He/she/it', past ? 'was' : 'i<u class="s3">s</u>', 1),
            be('We/you/they', past ? 'were' : 'are', 2)
          );
        }
        const m = ex.html.match(RE);
        if (!m) return main.push(ex);
        const g = m[0].toLowerCase();
        const list = [];
        if (g === 'i' || g.startsWith('i/')) list.push(['I', 0]);
        if (g.includes('he/she/it')) list.push(['he/she/it', 1]);
        if (g.includes('we/you/they')) list.push(['we/you/they', 2]);
        list.forEach(([name, order]) => {
          const subj = m.index === 0 ? name[0].toUpperCase() + name.slice(1) : name;
          main.push(make(ex.html.slice(0, m.index) + `<b class="subj">${subj}</b>` + ex.html.slice(m.index + m[0].length), order));
        });
      });

      const merge = list => {
        const bare = e => e.html.replace(/<b class="subj">.*?<\/b>/, '').replace(/\s+/g, ' ');
        const i = list.find(e => />I<\/b>/.test(e.html));
        const he = list.find(e => />he\/she\/it<\/b>/i.test(e.html));
        if (!i || !he || bare(i) !== bare(he)) return list;
        i.html = i.html.replace('>I</b>', '>I/he/she/it</b>');
        return list.filter(e => e !== he);
      };
      cell[form].examples = [...merge(main.sort((a, b) => a.order - b.order)), ...merge(toBe)];
    }));
  })();

  /* ==========================================================================
     3. THEME-ADAPTIVE TIMELINE SVG GENERATOR
     ========================================================================== */
  function getTimelineSVG(rowId, colId, large = false) {
    const w = large ? 320 : 128;
    const h = large ? 54 : 24;
    const y = large ? 30 : 13;
    const nowX = w / 2;
    const colColor = COLS[colId].svgColor;

    const baseLine = `
      <line x1="8" y1="${y}" x2="${w - 8}" y2="${y}" stroke="var(--tl-track)" stroke-width="${large ? 2 : 1.6}" stroke-linecap="round" />
      <line x1="${nowX}" y1="${y - (large ? 11 : 6)}" x2="${nowX}" y2="${y + (large ? 11 : 6)}" stroke="var(--tl-now)" stroke-width="${large ? 2 : 1.6}" stroke-dasharray="${large ? '3,2' : '2,1.5'}" />
      ${large ? `
        <text x="10" y="${h - 4}" font-size="10" fill="var(--tl-label)" font-weight="600">PAST</text>
        <text x="${nowX}" y="12" font-size="10" fill="var(--tl-now)" font-weight="700" text-anchor="middle">NOW</text>
        <text x="${w - 10}" y="${h - 4}" font-size="10" fill="var(--tl-label)" font-weight="600" text-anchor="end">FUTURE</text>
      ` : ''}
    `;

    let shape = '';
    const r = large ? 5.5 : 3.2;

    if (rowId === 'present' && colId === 'simple') {
      const pts = [0.18, 0.34, 0.5, 0.66, 0.82];
      shape = pts.map(p => `<circle cx="${w * p}" cy="${y}" r="${r}" fill="${colColor}" />`).join('');
    } else if (rowId === 'present' && colId === 'continuous') {
      const x1 = nowX - (large ? 34 : 16);
      const x2 = nowX + (large ? 34 : 16);
      shape = `
        <rect x="${x1}" y="${y - (large ? 6 : 3.5)}" width="${x2 - x1}" height="${large ? 12 : 7}" rx="${large ? 6 : 3.5}" fill="${colColor}" fill-opacity="0.24" stroke="${colColor}" stroke-width="${large ? 2 : 1.5}" />
        <circle cx="${nowX}" cy="${y}" r="${r}" fill="${colColor}" />
      `;
    } else if (rowId === 'present' && colId === 'perfect') {
      const x1 = w * 0.24;
      shape = `
        <path d="M ${x1} ${y} Q ${(x1 + nowX) / 2} ${y - (large ? 16 : 9)} ${nowX - 2} ${y - 1}" fill="none" stroke="${colColor}" stroke-width="${large ? 2.4 : 1.8}" stroke-linecap="round" />
        <circle cx="${x1}" cy="${y}" r="${r * 0.85}" fill="${colColor}" fill-opacity="0.55" />
        <circle cx="${nowX}" cy="${y}" r="${r}" fill="${colColor}" />
      `;
    } else if (rowId === 'present' && colId === 'perfect_continuous') {
      const x1 = w * 0.2;
      shape = `
        <rect x="${x1}" y="${y - (large ? 5 : 3)}" width="${nowX - x1}" height="${large ? 10 : 6}" rx="${large ? 5 : 3}" fill="${colColor}" fill-opacity="0.26" stroke="${colColor}" stroke-width="${large ? 2 : 1.5}" />
        <circle cx="${nowX}" cy="${y}" r="${r}" fill="${colColor}" />
      `;
    } else if (rowId === 'past' && colId === 'simple') {
      shape = `<circle cx="${w * 0.27}" cy="${y}" r="${r + (large ? 1 : 0.4)}" fill="${colColor}" />`;
    } else if (rowId === 'past' && colId === 'continuous') {
      const x1 = w * 0.14;
      const ww = w * 0.26;
      shape = `<rect x="${x1}" y="${y - (large ? 6 : 3.5)}" width="${ww}" height="${large ? 12 : 7}" rx="${large ? 6 : 3.5}" fill="${colColor}" fill-opacity="0.26" stroke="${colColor}" stroke-width="${large ? 2 : 1.5}" />`;
    } else if (rowId === 'past' && colId === 'perfect') {
      const x1 = w * 0.15;
      const x2 = w * 0.36;
      shape = `
        <path d="M ${x1} ${y} Q ${(x1 + x2) / 2} ${y - (large ? 14 : 8)} ${x2} ${y}" fill="none" stroke="${colColor}" stroke-width="${large ? 2.2 : 1.6}" />
        <circle cx="${x1}" cy="${y}" r="${r}" fill="${colColor}" />
        <line x1="${x2}" y1="${y - (large ? 8 : 5)}" x2="${x2}" y2="${y + (large ? 8 : 5)}" stroke="var(--tl-ref)" stroke-width="${large ? 2 : 1.5}" />
      `;
    } else if (rowId === 'past' && colId === 'perfect_continuous') {
      const x1 = w * 0.12;
      const x2 = w * 0.37;
      shape = `
        <rect x="${x1}" y="${y - (large ? 5 : 3)}" width="${x2 - x1}" height="${large ? 10 : 6}" rx="${large ? 5 : 3}" fill="${colColor}" fill-opacity="0.26" stroke="${colColor}" stroke-width="${large ? 2 : 1.5}" />
        <line x1="${x2}" y1="${y - (large ? 8 : 5)}" x2="${x2}" y2="${y + (large ? 8 : 5)}" stroke="var(--tl-ref)" stroke-width="${large ? 2 : 1.5}" />
      `;
    } else if (rowId === 'future' && colId === 'simple') {
      shape = `<circle cx="${w * 0.74}" cy="${y}" r="${r + (large ? 1 : 0.4)}" fill="${colColor}" />`;
    } else if (rowId === 'future' && colId === 'continuous') {
      const x1 = w * 0.61;
      const ww = w * 0.26;
      shape = `<rect x="${x1}" y="${y - (large ? 6 : 3.5)}" width="${ww}" height="${large ? 12 : 7}" rx="${large ? 6 : 3.5}" fill="${colColor}" fill-opacity="0.26" stroke="${colColor}" stroke-width="${large ? 2 : 1.5}" />`;
    } else if (rowId === 'future' && colId === 'perfect') {
      const x1 = w * 0.61;
      const x2 = w * 0.84;
      shape = `
        <path d="M ${x1} ${y} Q ${(x1 + x2) / 2} ${y - (large ? 14 : 8)} ${x2} ${y}" fill="none" stroke="${colColor}" stroke-width="${large ? 2.2 : 1.6}" />
        <circle cx="${x1}" cy="${y}" r="${r * 0.85}" fill="${colColor}" />
        <line x1="${x2}" y1="${y - (large ? 8 : 5)}" x2="${x2}" y2="${y + (large ? 8 : 5)}" stroke="var(--tl-ref)" stroke-width="${large ? 2 : 1.5}" />
      `;
    } else if (rowId === 'future' && colId === 'perfect_continuous') {
      const x1 = w * 0.56;
      const x2 = w * 0.85;
      shape = `
        <rect x="${x1}" y="${y - (large ? 5 : 3)}" width="${x2 - x1}" height="${large ? 10 : 6}" rx="${large ? 5 : 3}" fill="${colColor}" fill-opacity="0.26" stroke="${colColor}" stroke-width="${large ? 2 : 1.5}" />
        <line x1="${x2}" y1="${y - (large ? 8 : 5)}" x2="${x2}" y2="${y + (large ? 8 : 5)}" stroke="var(--tl-ref)" stroke-width="${large ? 2 : 1.5}" />
      `;
    }

    return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="overflow:visible" aria-hidden="true">${baseLine}${shape}</svg>`;
  }

  /* ==========================================================================
     4. STATE, STORAGE & FLUID SEGMENTED CONTROLS
     ========================================================================== */
  const DEFAULT_ROW_ORDER = ['past', 'present', 'future'];
  const DEFAULT_COL_ORDER = ['simple', 'continuous', 'perfect', 'perfect_continuous'];
  const STORAGE_KEY = 'english_tenses_peitho_v1';
  const THEME_KEY = 'compentable_peitho_theme';

  const MOBILE_COL_SHORT = {
    simple: 'Simple',
    continuous: 'Continuous',
    perfect: 'Perfect',
    perfect_continuous: 'Perf. Cont.'
  };

  let state = {
    rowOrder: [...DEFAULT_ROW_ORDER],
    colOrder: [...DEFAULT_COL_ORDER],
    colFilter: 'all',
    timeFilter: 'all',
    formFilter: 'all',
    hl: 'all',
    showExamples: true,
    showMarkers: true,
    showUsage: true,
    hideBe: false
  };

  function loadSavedSettings() {
    try {
      const legacyBe = localStorage.getItem('tenses_peitho_hide_be');
      if (legacyBe === '1') state.hideBe = true;

      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (
        Array.isArray(parsed.rowOrder) &&
        parsed.rowOrder.length === DEFAULT_ROW_ORDER.length &&
        DEFAULT_ROW_ORDER.every(id => parsed.rowOrder.includes(id))
      ) {
        state.rowOrder = parsed.rowOrder;
      }
      if (
        Array.isArray(parsed.colOrder) &&
        parsed.colOrder.length === DEFAULT_COL_ORDER.length &&
        DEFAULT_COL_ORDER.every(id => parsed.colOrder.includes(id))
      ) {
        state.colOrder = parsed.colOrder;
      }
      if (parsed.colFilter === 'all' || COLS[parsed.colFilter]) state.colFilter = parsed.colFilter;
      if (['all', 'past', 'present', 'future'].includes(parsed.timeFilter)) state.timeFilter = parsed.timeFilter;
      if (['all', 'pos', 'neg', 'que'].includes(parsed.formFilter)) state.formFilter = parsed.formFilter;
      if (['all', 'aux', 'neg', 'base', 'ing', 'ed'].includes(parsed.hl)) state.hl = parsed.hl;
      if (typeof parsed.showExamples === 'boolean') state.showExamples = parsed.showExamples;
      if (typeof parsed.showMarkers === 'boolean') state.showMarkers = parsed.showMarkers;
      if (typeof parsed.showUsage === 'boolean') state.showUsage = parsed.showUsage;
      if (typeof parsed.hideBe === 'boolean') state.hideBe = parsed.hideBe;
    } catch (_) {}
  }

  function saveSettings() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (_) {
      return false;
    }
  }

  // Peitho Fluid 2D Sliding Segmented Controls
  const allSegs = [];
  function initSegmented(seg) {
    const thumb = document.createElement('span');
    thumb.className = 'seg-thumb';
    seg.prepend(thumb);
    seg.dataset.sliding = '1';

    function positionThumb(instant) {
      const active = seg.querySelector('button.active');
      if (!active || active.offsetWidth === 0) return;
      if (instant) thumb.style.transition = 'none';
      thumb.style.width = active.offsetWidth + 'px';
      thumb.style.height = active.offsetHeight + 'px';
      thumb.style.transform = `translate3d(${active.offsetLeft}px, ${active.offsetTop}px, 0)`;
      if (instant) {
        void thumb.offsetWidth;
        thumb.style.transition = '';
      }
    }
    seg._reposition = positionThumb;
    allSegs.push(seg);
    positionThumb(true);
  }

  function repositionAllSegs(instant = false) {
    allSegs.forEach(s => s._reposition?.(instant));
  }

  /* ==========================================================================
     5. TOAST NOTIFICATIONS & SPEECH SYNTHESIS
     ========================================================================== */
  const toastStack = document.getElementById('toast-stack');

  function showToast(msg, tone = 'blue') {
    if (!toastStack) return;
    const el = document.createElement('div');
    el.className = 'toast-live';
    const tileCls = tone === 'green' ? 'tile-emerald' : tone === 'amber' ? 'tile-amber' : 'tile-blue';
    const ico = tone === 'swap' ? iconSvg('swap', 12, 2.2) : iconSvg('check', 12, 2.4);
    el.innerHTML = `<span class="tile tile-xs ${tileCls}">${ico}</span><span>${msg}</span>`;
    toastStack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(6px)';
      el.style.transition = 'opacity 180ms ease, transform 180ms ease';
      setTimeout(() => el.remove(), 190);
    }, 2300);
  }

  function speakText(text) {
    if (!('speechSynthesis' in window)) {
      showToast('Озвучка не поддерживается в этом браузере', 'amber');
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-US';
      utter.rate = 0.94;
      window.speechSynthesis.speak(utter);
    } catch (_) {
      showToast('Не удалось воспроизвести озвучку', 'amber');
    }
  }

  /* ==========================================================================
     6. HEADER DROPDOWN FILTERS & TOOLBAR SYNCHRONIZATION
     ========================================================================== */
  const GRID_4_ICO = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/></svg>';

  const DROPDOWN_CONFIG = {
    time: {
      stateKey: 'timeFilter',
      btnId: 'dd-btn-time',
      labelId: 'dd-label-time',
      options: [
        { value: 'all', labelHtml: '<span>Все времена</span>', triggerHtml: '<span class="hdr-pill-lbl">Время</span>' },
        { value: 'past', labelHtml: '<span class="seg-dot amber"></span><span>Past</span>', triggerHtml: '<span class="seg-dot amber"></span><span class="hdr-pill-lbl">Past</span>' },
        { value: 'present', labelHtml: '<span class="seg-dot green"></span><span>Present</span>', triggerHtml: '<span class="seg-dot green"></span><span class="hdr-pill-lbl">Present</span>' },
        { value: 'future', labelHtml: '<span class="seg-dot blue"></span><span>Future</span>', triggerHtml: '<span class="seg-dot blue"></span><span class="hdr-pill-lbl">Future</span>' }
      ]
    },
    col: {
      stateKey: 'colFilter',
      btnId: 'dd-btn-col',
      labelId: 'dd-label-col',
      options: [
        { value: 'all', labelHtml: `<span class="seg-ico" aria-hidden="true">${GRID_4_ICO}</span><span>Все аспекты</span>`, triggerHtml: `<span class="seg-ico" aria-hidden="true">${GRID_4_ICO}</span><span class="hdr-pill-lbl">Аспект</span>` },
        { value: 'simple', labelHtml: `<span class="seg-ico blue" aria-hidden="true">${iconSvg('repeat', 13.5, 2)}</span><span>Simple</span>`, triggerHtml: `<span class="seg-ico blue" aria-hidden="true">${iconSvg('repeat', 13, 2)}</span><span class="hdr-pill-lbl">Simple</span>` },
        { value: 'continuous', labelHtml: `<span class="seg-ico violet" aria-hidden="true">${iconSvg('activity', 13.5, 2)}</span><span>Continuous</span>`, triggerHtml: `<span class="seg-ico violet" aria-hidden="true">${iconSvg('activity', 13, 2)}</span><span class="hdr-pill-lbl">Continuous</span>` },
        { value: 'perfect', labelHtml: `<span class="seg-ico green" aria-hidden="true">${iconSvg('checkCheck', 13.5, 2)}</span><span>Perfect</span>`, triggerHtml: `<span class="seg-ico green" aria-hidden="true">${iconSvg('checkCheck', 13, 2)}</span><span class="hdr-pill-lbl">Perfect</span>` },
        { value: 'perfect_continuous', labelHtml: `<span class="seg-ico amber" aria-hidden="true">${iconSvg('hourglass', 13.5, 2)}</span><span>Perfect Cont.</span>`, triggerHtml: `<span class="seg-ico amber" aria-hidden="true">${iconSvg('hourglass', 13, 2)}</span><span class="hdr-pill-lbl">Perf. Cont.</span>` }
      ]
    },
    form: {
      stateKey: 'formFilter',
      btnId: 'dd-btn-form',
      labelId: 'dd-label-form',
      options: [
        { value: 'all', labelHtml: '<span>Все</span><span class="seg-signs-all" aria-hidden="true"><span class="pos">+</span><span class="neg">−</span><span class="que">?</span></span>', triggerHtml: '<span class="seg-signs-all" aria-hidden="true"><span class="pos">+</span><span class="neg">−</span><span class="que">?</span></span><span class="hdr-pill-lbl">Формы</span>' },
        { value: 'pos', labelHtml: '<span class="seg-sign pos" aria-hidden="true">+</span><span>Утверждение</span>', triggerHtml: '<span class="seg-sign pos" aria-hidden="true">+</span><span class="hdr-pill-lbl">Утв.</span>' },
        { value: 'neg', labelHtml: '<span class="seg-sign neg" aria-hidden="true">−</span><span>Отрицание</span>', triggerHtml: '<span class="seg-sign neg" aria-hidden="true">−</span><span class="hdr-pill-lbl">Отр.</span>' },
        { value: 'que', labelHtml: '<span class="seg-sign que" aria-hidden="true">?</span><span>Вопрос</span>', triggerHtml: '<span class="seg-sign que" aria-hidden="true">?</span><span class="hdr-pill-lbl">Вопр.</span>' }
      ]
    },
    hl: {
      stateKey: 'hl',
      btnId: 'dd-btn-hl',
      labelId: 'dd-label-hl',
      options: [
        {
          value: 'all',
          labelHtml: `<span class="seg-ico" aria-hidden="true">${iconSvg('swatches', 14, 1.9)}</span><span>Все цвета и окончания</span>`,
          triggerHtml: `<span class="seg-ico" aria-hidden="true">${iconSvg('swatches', 13.5, 1.9)}</span><span class="hdr-pill-lbl">Окончания</span>`
        },
        {
          value: 'aux',
          labelHtml: `<span class="hdr-dd-ico-pill aux" aria-hidden="true">${iconSvg('link', 13, 2)}</span><span class="hdr-dd-stack"><span class="hdr-dd-head"><b>be, do, have, will</b><span class="hdr-dd-role">помощник</span></span><span class="hdr-dd-sub">Задаёт время, строит вопрос и отрицание</span></span>`,
          triggerHtml: `${iconSvg('link', 13, 2)}<span class="hdr-pill-lbl">Помощник</span>`,
          hasSub: true
        },
        {
          value: 'neg',
          labelHtml: `<span class="hdr-dd-ico-pill neg" aria-hidden="true">${iconSvg('ban', 13, 2)}</span><span class="hdr-dd-stack"><span class="hdr-dd-head"><b>not</b><span class="hdr-dd-role">отрицание</span></span><span class="hdr-dd-sub">Ставится после первого помощника</span></span>`,
          triggerHtml: `${iconSvg('ban', 13, 2)}<span class="hdr-pill-lbl">not</span>`,
          hasSub: true
        },
        {
          value: 'base',
          labelHtml: `<span class="hdr-dd-ico-pill base" aria-hidden="true">${iconSvg('bolt', 13, 2)}</span><span class="hdr-dd-stack"><span class="hdr-dd-head"><b>V / Vs</b><span class="hdr-dd-role">основной глагол</span></span><span class="hdr-dd-sub">Начальная форма, Vs для he/she/it и to be</span></span>`,
          triggerHtml: `${iconSvg('bolt', 13, 2)}<span class="hdr-pill-lbl">V / Vs</span>`,
          hasSub: true
        },
        {
          value: 'ing',
          labelHtml: `<span class="hdr-dd-ico-pill ing" aria-hidden="true">${iconSvg('waves', 13, 2)}</span><span class="hdr-dd-stack"><span class="hdr-dd-head"><b>Ving</b><span class="hdr-dd-role">процесс</span></span><span class="hdr-dd-sub">Показывает длительность во всех Continuous</span></span>`,
          triggerHtml: `${iconSvg('waves', 13, 2)}<span class="hdr-pill-lbl">Ving</span>`,
          hasSub: true
        },
        {
          value: 'ed',
          labelHtml: `<span class="hdr-dd-ico-pill ed" aria-hidden="true">${iconSvg('chevBackDouble', 13, 2)}</span><span class="hdr-dd-stack"><span class="hdr-dd-head"><b>V2 / V3</b><span class="hdr-dd-role">прошедшие формы</span></span><span class="hdr-dd-sub">V2 в Past Simple, V3 во всех Perfect</span></span>`,
          triggerHtml: `${iconSvg('chevBackDouble', 13, 2)}<span class="hdr-pill-lbl">V2 / V3</span>`,
          hasSub: true
        }
      ]
    }
  };

  let openDropdownKey = null;

  function closeHeaderDropdown() {
    const menu = document.getElementById('hdr-dropdown-menu');
    if (menu) menu.hidden = true;
    document.querySelectorAll('[data-dropdown]').forEach(btn => {
      btn.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
    });
    openDropdownKey = null;
  }

  function openHeaderDropdown(key, triggerBtn) {
    const menu = document.getElementById('hdr-dropdown-menu');
    const cfg = DROPDOWN_CONFIG[key];
    if (!menu || !cfg || !triggerBtn) return;

    if (openDropdownKey === key && !menu.hidden) {
      closeHeaderDropdown();
      return;
    }

    closeHeaderDropdown();
    openDropdownKey = key;
    triggerBtn.classList.add('is-open');
    triggerBtn.setAttribute('aria-expanded', 'true');

    const currentVal = state[cfg.stateKey];
    menu.innerHTML = cfg.options.map(opt => {
      const active = opt.value === currentVal;
      return `
        <button type="button" class="hdr-dd-opt${active ? ' active' : ''}${opt.hasSub ? ' has-sub' : ''}" role="menuitemradio" aria-checked="${active}" data-dd-key="${key}" data-dd-val="${opt.value}">
          <span class="hdr-dd-opt-left">${opt.labelHtml}</span>
          <span class="hdr-dd-check" aria-hidden="true">${iconSvg('check', 13, 2.3)}</span>
        </button>
      `;
    }).join('');

    menu.hidden = false;
    const rect = triggerBtn.getBoundingClientRect();
    const menuW = menu.offsetWidth || 210;
    const left = Math.max(10, Math.min(rect.left, window.innerWidth - menuW - 10));
    const top = rect.bottom + 6;
    menu.style.left = `${left}px`;
    menu.style.top = `${top}px`;
  }

  function syncBeButtonUI() {
    const btnBe = document.getElementById('btn-toggle-be');
    if (!btnBe) return;
    const beHidden = Boolean(state.hideBe);
    document.body.classList.toggle('no-be', beHidden);
    const disabled = !state.showExamples;
    btnBe.disabled = disabled;
    if (disabled) btnBe.setAttribute('aria-disabled', 'true');
    else btnBe.removeAttribute('aria-disabled');
    btnBe.classList.toggle('is-off', !disabled && beHidden);
    btnBe.setAttribute('aria-pressed', String(!disabled && !beHidden));
    btnBe.innerHTML = `${iconSvg(beHidden ? 'eye' : 'eyeOff', 13.5, 1.9)}<span class="hdr-pill-lbl">to be</span>`;
    btnBe.title = disabled
      ? 'Доступно, только когда включены примеры'
      : (beHidden ? 'Показать примеры с to be' : 'Скрыть примеры с to be');
  }

  function syncToolbarUI() {
    Object.entries(DROPDOWN_CONFIG).forEach(([key, cfg]) => {
      const btn = document.getElementById(cfg.btnId);
      const lbl = document.getElementById(cfg.labelId);
      const val = state[cfg.stateKey];
      const opt = cfg.options.find(o => o.value === val) || cfg.options[0];
      if (lbl) lbl.innerHTML = opt.triggerHtml;
      if (btn) {
        if (key === 'hl') {
          btn.classList.remove('is-filtered', 'is-hl-aux', 'is-hl-neg', 'is-hl-base', 'is-hl-ing', 'is-hl-ed');
          if (val !== 'all') btn.classList.add(`is-hl-${val}`);
        } else {
          btn.classList.toggle('is-filtered', val !== 'all');
        }
      }
    });

    const btnEx = document.getElementById('btn-toggle-examples');
    if (btnEx) {
      btnEx.classList.toggle('is-off', !state.showExamples);
      btnEx.setAttribute('aria-pressed', String(state.showExamples));
      btnEx.innerHTML = `${iconSvg(state.showExamples ? 'eye' : 'eyeOff', 13.5, 1.9)}<span class="hdr-pill-lbl">${state.showExamples ? 'Примеры' : 'Без примеров'}</span>`;
    }

    syncBeButtonUI();

    const btnMk = document.getElementById('btn-toggle-markers');
    if (btnMk) {
      btnMk.classList.toggle('is-off', !state.showMarkers);
      btnMk.setAttribute('aria-pressed', String(state.showMarkers));
      btnMk.innerHTML = `${iconSvg(state.showMarkers ? 'sparkle' : 'sparkleOff', 13.5, 1.9)}<span class="hdr-pill-lbl">${state.showMarkers ? 'Маркеры' : 'Без маркеров'}</span>`;
      btnMk.title = state.showMarkers ? 'Скрыть слова-маркеры' : 'Показать слова-маркеры';
    }

    const btnUs = document.getElementById('btn-toggle-usage');
    if (btnUs) {
      btnUs.classList.toggle('is-off', !state.showUsage);
      btnUs.setAttribute('aria-pressed', String(state.showUsage));
      btnUs.innerHTML = `${iconSvg(state.showUsage ? 'usage' : 'usageOff', 13.5, 1.9)}<span class="hdr-pill-lbl">${state.showUsage ? 'Основное' : 'Без основного'}</span>`;
      btnUs.title = state.showUsage ? 'Скрыть блок «Основное» во временах и аспектах' : 'Показать блок «Основное» во временах и аспектах';
    }
  }

  /* ==========================================================================
     7. RENDER INTERACTIVE 12-TENSE MATRIX
     ========================================================================== */
  function renderFormBlock(type, data) {
    const meta = {
      pos: { cls: 'form-pos', sign: '+' },
      neg: { cls: 'form-neg', sign: '−' },
      que: { cls: 'form-que', sign: '?' }
    }[type];

    const examplesHtml = `
      <div class="ex">
        ${data.examples.map(ex => `
          <div class="${ex.html.includes('<i>to be:</i>') ? 'tobe ' : ''}ex-row">
            <span class="ex-text">${ex.html}</span>
            <button type="button" data-speak="${ex.speak.replace(/"/g, '&quot;')}" class="speak-btn" title="Озвучить пример" aria-label="Озвучить пример">
              ${iconSvg('volume', 13.5, 1.9)}
            </button>
          </div>
        `).join('')}
      </div>
    `;

    return `
      <div class="form-block ${meta.cls}">
        <div class="form-formula-row">
          <span class="form-sign" aria-hidden="true">${meta.sign}</span>
          <div class="form-formula">${data.formula}</div>
        </div>
        ${examplesHtml}
      </div>
    `;
  }

  let built = false;

  function syncMobileAspectNav() {
    const box = document.querySelector('.table-scroll');
    const grid = document.getElementById('tenses-grid');
    if (!box || !grid) return;
    box.classList.toggle('can-pan-x', box.scrollWidth > box.clientWidth + 2);
    if (state.colFilter !== 'all') return;

    const headers = state.colOrder
      .map(c => grid.querySelector(`.col-header[data-col="${c}"]`))
      .filter(Boolean);
    if (!headers.length) return;

    const boxRect = box.getBoundingClientRect();
    let activeCol = headers[0].dataset.col;

    if (box.scrollWidth > box.clientWidth + 4 && box.scrollLeft + box.clientWidth >= box.scrollWidth - 8) {
      activeCol = headers[headers.length - 1].dataset.col;
    } else {
      let bestDist = Infinity;
      headers.forEach(h => {
        const dist = Math.abs(h.getBoundingClientRect().left - boxRect.left);
        if (dist < bestDist) {
          bestDist = dist;
          activeCol = h.dataset.col;
        }
      });
    }

    grid.querySelectorAll('.mobile-aspect-btn').forEach(btn => {
      const active = btn.dataset.scrollCol === activeCol;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  }

  function applyState() {
    const grid = document.getElementById('tenses-grid');
    const q = sel => grid.querySelector(sel);
    const order = [
      q('.desktop-corner'),
      ...state.colOrder.map(c => q(`.col-header[data-col="${c}"]`))
    ];
    state.rowOrder.forEach(r => {
      order.push(
        q(`.row-header[data-row="${r}"]`),
        ...state.colOrder.map(c => q(`.tense-cell[data-cell-key="${r}:${c}"]`))
      );
    });

    if (order.some((el, i) => grid.children[i] !== el)) {
      grid.append(...order);
    }

    order.forEach(el => {
      const { row, col } = el.dataset;
      const hideRow = row && state.timeFilter !== 'all' && row !== state.timeFilter;
      const hideCol = col && state.colFilter !== 'all' && col !== state.colFilter;
      el.style.display = hideRow || hideCol ? 'none' : '';
    });

    grid.querySelectorAll('.mobile-aspect-nav').forEach(nav => {
      const btns = state.colOrder
        .map(c => nav.querySelector(`.mobile-aspect-btn[data-scroll-col="${c}"]`))
        .filter(Boolean);
      if (btns.some((b, i) => nav.children[i] !== b)) nav.append(...btns);
    });

    grid.querySelectorAll('.col-header .usage-chips').forEach(wrap => {
      const chips = state.rowOrder
        .map(r => wrap.querySelector(`.usage-chip[data-usage-row="${r}"]`))
        .filter(Boolean);
      if (chips.some((el, i) => wrap.children[i] !== el)) wrap.append(...chips);
    });

    grid.querySelectorAll('.row-header .usage-chips').forEach(wrap => {
      const chips = state.colOrder
        .map(c => wrap.querySelector(`.usage-chip[data-usage-col="${c}"]`))
        .filter(Boolean);
      if (chips.some((el, i) => wrap.children[i] !== el)) wrap.append(...chips);
    });

    grid.style.setProperty('--n', state.colFilter === 'all' ? 4 : 1);
    grid.classList.toggle('single-col', state.colFilter !== 'all');
    grid.dataset.form = state.formFilter;
    if (state.hl && state.hl !== 'all') grid.dataset.hl = state.hl;
    else delete grid.dataset.hl;
    grid.classList.toggle('no-ex', !state.showExamples);
    grid.classList.toggle('no-mk', !state.showMarkers);
    grid.classList.toggle('no-usage', !state.showUsage);
    requestAnimationFrame(syncMobileAspectNav);
  }

  function buildGrid() {
    built = true;
    const grid = document.getElementById('tenses-grid');
    let html = '';

    // Desktop top-left corner cell
    html += `
      <div class="desktop-corner">
        <div class="corner-top">
          <span class="corner-kicker">Matrix · 12</span>
          <span class="grip-pill desktop-only-flex">${iconSvg('swap', 13, 1.9)}</span>
        </div>
        <div class="corner-axes">
          <div class="corner-axis"><span class="axis-arrow x">→</span><span>Аспект (столбцы)</span></div>
          <div class="corner-axis"><span class="axis-arrow y">↓</span><span>Время (строки)</span></div>
        </div>
      </div>
    `;

    // 4 Column headers
    state.colOrder.forEach(colId => {
      const col = COLS[colId];
      html += `
        <div
          class="drag-header col-header"
          data-drag-type="col"
          data-drag-id="${colId}"
          data-col="${colId}"
          title="Зажмите и перетащите на ПК, чтобы поменять столбец местами"
        >
          <div>
            <div class="col-header-top">
              <div class="col-header-title-wrap">
                <span class="tile tile-sm ${col.tileCls}">${iconSvg(col.icon, 14, 1.9)}</span>
                <span class="col-header-title">${col.title}</span>
              </div>
              <span class="grip-pill desktop-only-flex">${iconSvg('gripH', 14, 2)}</span>
            </div>
            <div class="col-header-meta">
              <span class="col-header-ru">${col.ru}</span>
              <span class="col-header-hint">${col.hint}</span>
            </div>
          </div>
          <div class="header-usage">
            <span class="usage-label">Основное</span>
            <div class="usage-chips">${state.rowOrder.map(rId => `<span class="usage-chip" data-usage-row="${rId}" title="${ROWS[rId].title} ${col.title}"><span class="usage-dot" style="background:${ROWS[rId].dotColor}" aria-hidden="true"></span><span>${CELL_USAGE[`${rId}:${colId}`]}</span></span>`).join('')}</div>
          </div>
        </div>
      `;
    });

    // 3 Time Rows + 4 Cells each
    DEFAULT_ROW_ORDER.forEach(rowId => {
      const row = ROWS[rowId];

      html += `
        <div
          class="drag-header row-header"
          data-drag-type="row"
          data-drag-id="${rowId}"
          data-row="${rowId}"
          title="Зажмите и перетащите на ПК, чтобы поменять строку местами"
        >
          <div class="row-header-top">
            <span class="tile tile-sm ${row.tileCls}">${iconSvg(row.icon, 14, 1.9)}</span>
            <span class="grip-pill desktop-only-flex">${iconSvg('gripV', 14, 2)}</span>
          </div>
          <div class="row-body">
            <div class="row-title">${row.title}</div>
            <div class="row-ru">${row.ru}</div>
            <div class="row-hint">${row.hint}</div>
          </div>
          <div class="compact-only-flex" style="align-items:center;gap:4px">
            <button type="button" data-move-row="${rowId}" data-dir="-1" class="btn btn-icon btn-sm mobile-move-row" title="Поднять выше" aria-label="Поднять строку ${row.title} выше">
              ${iconSvg('chevUp', 14, 2.1)}
            </button>
            <button type="button" data-move-row="${rowId}" data-dir="1" class="btn btn-icon btn-sm mobile-move-row" title="Опустить ниже" aria-label="Опустить строку ${row.title} ниже">
              ${iconSvg('chevDown', 14, 2.1)}
            </button>
          </div>
          <div class="header-usage">
            <span class="usage-label">Основное</span>
            <div class="usage-chips">${state.colOrder.map(cId => `<span class="usage-chip" data-usage-col="${cId}" title="${row.title} ${COLS[cId].title}"><span class="usage-dot" style="background:${COLS[cId].svgColor}" aria-hidden="true"></span><span>${CELL_USAGE[`${rowId}:${cId}`]}</span></span>`).join('')}</div>
          </div>
          <div class="mobile-aspect-nav" role="tablist" aria-label="Аспекты (${row.title})">
            ${state.colOrder.map((c, idx) => `<button type="button" role="tab" aria-selected="${idx === 0}" data-scroll-col="${c}" class="mobile-aspect-btn${idx === 0 ? ' is-active' : ''}">${MOBILE_COL_SHORT[c]}</button>`).join('')}
          </div>
          <div class="row-drag-footer">
            <span class="tag-dot" style="background:${row.dotColor}"></span>
            <span>Перетащите ↕</span>
          </div>
        </div>
      `;

      state.colOrder.forEach(colId => {
        const cellKey = `${rowId}:${colId}`;
        const cell = CELLS[cellKey];
        const col = COLS[colId];

        const markersHtml = `
          <div class="mk">
            ${cell.markers.map(m => `<span class="tag tag-neutral">${m}</span>`).join('')}
          </div>
        `;

        html += `
          <article
            class="tense-cell"
            data-row="${rowId}"
            data-col="${colId}"
            data-cell-key="${cellKey}"
          >
            <div class="cell-main">
              <div class="cell-head">
                <div class="cell-head-main">
                  <div class="compact-only-flex cell-compact-badges">
                    <span class="tag ${col.tagCls}">${col.title}</span>
                    <span class="tag ${row.tagCls}">${row.title}</span>
                  </div>
                  <div class="cell-short-ru">${cell.shortRu}</div>
                  <div class="cell-timeline">${getTimelineSVG(rowId, colId, false)}</div>
                </div>
                <button
                  type="button"
                  data-open-modal="${cellKey}"
                  class="btn btn-icon btn-sm btn-ghost open-modal-btn"
                  title="Подробный разбор и озвучка"
                  aria-label="Открыть разбор ${row.title} ${col.title}"
                >
                  ${iconSvg('expand', 13.5, 1.9)}
                </button>
              </div>

              <div class="forms-stack">
                ${renderFormBlock('pos', cell.pos)}
                ${renderFormBlock('neg', cell.neg)}
                ${renderFormBlock('que', cell.que)}
              </div>
            </div>

            ${markersHtml}
          </article>
        `;
      });
    });

    grid.innerHTML = html;

    // Classify verb highlights into base / ing / ed for interactive legend filtering
    grid.querySelectorAll('.verb-hl').forEach(el => {
      const t = el.textContent;
      el.classList.add(/ing$/i.test(t) ? 'hl-ing' : /ed$|found|V2|V3/i.test(t) ? 'hl-ed' : 'hl-base');
    });
  }

  function renderGrid() {
    if (!built) buildGrid();
    applyState();
  }

  /* ==========================================================================
     8. WIDE-DESKTOP POINTER DRAG & SWAP (HEADERS)
     ========================================================================== */
  let dragCtx = null;

  function clearDragVisuals() {
    document.querySelectorAll('.is-dragging-source').forEach(el => el.classList.remove('is-dragging-source'));
    document.querySelectorAll('.is-drop-target').forEach(el => el.classList.remove('is-drop-target'));
    const ghost = document.getElementById('drag-ghost');
    if (ghost) ghost.style.display = 'none';
    document.body.style.cursor = '';
  }

  function markGroup(type, id, className) {
    const attr = type === 'row' ? `[data-row="${id}"]` : `[data-col="${id}"]`;
    document.querySelectorAll(attr).forEach(el => el.classList.add(className));
  }

  function findDropTarget(type, clientX, clientY) {
    const selector = type === 'col' ? '.col-header' : '.row-header';
    const headers = Array.from(document.querySelectorAll(selector));
    for (const h of headers) {
      if (h.style.display === 'none') continue;
      const rect = h.getBoundingClientRect();
      if (type === 'col') {
        if (clientX >= rect.left - 8 && clientX <= rect.right + 8) return h.dataset.dragId;
      } else {
        if (clientY >= rect.top - 8 && clientY <= rect.bottom + 8) return h.dataset.dragId;
      }
    }
    return null;
  }

  function onHeaderPointerMove(e) {
    if (!dragCtx) return;
    const dx = e.clientX - dragCtx.startX;
    const dy = e.clientY - dragCtx.startY;

    if (!dragCtx.active && Math.hypot(dx, dy) > 6) {
      dragCtx.active = true;
      document.body.style.cursor = 'grabbing';
      markGroup(dragCtx.type, dragCtx.id, 'is-dragging-source');
      const ghost = document.getElementById('drag-ghost');
      const ghostLabel = document.getElementById('drag-ghost-label');
      ghostLabel.textContent = dragCtx.type === 'row'
        ? `Строка: ${ROWS[dragCtx.id].title}`
        : `Столбец: ${COLS[dragCtx.id].title}`;
      ghost.style.display = 'inline-flex';
    }

    if (!dragCtx.active) return;

    const ghost = document.getElementById('drag-ghost');
    ghost.style.left = `${e.clientX}px`;
    ghost.style.top = `${e.clientY}px`;

    const targetId = findDropTarget(dragCtx.type, e.clientX, e.clientY);
    if (targetId !== dragCtx.targetId) {
      document.querySelectorAll('.is-drop-target').forEach(el => el.classList.remove('is-drop-target'));
      dragCtx.targetId = targetId;
      if (targetId && targetId !== dragCtx.id) {
        markGroup(dragCtx.type, targetId, 'is-drop-target');
      }
    }
  }

  function onHeaderPointerUp(e) {
    if (!dragCtx) return;
    if (e.type === 'pointercancel') dragCtx = { ...dragCtx, active: true, targetId: null };
    const ctx = dragCtx;
    dragCtx = null;
    window.removeEventListener('pointermove', onHeaderPointerMove);
    window.removeEventListener('pointerup', onHeaderPointerUp);
    window.removeEventListener('pointercancel', onHeaderPointerUp);

    clearDragVisuals();

    // No focus-dimming on header click
    if (!ctx.active) return;

    if (ctx.targetId && ctx.targetId !== ctx.id) {
      const list = ctx.type === 'row' ? state.rowOrder : state.colOrder;
      const fromIdx = list.indexOf(ctx.id);
      const toIdx = list.indexOf(ctx.targetId);
      if (fromIdx !== -1 && toIdx !== -1) {
        [list[fromIdx], list[toIdx]] = [list[toIdx], list[fromIdx]];
        saveSettings();
        renderGrid();
        const nameA = ctx.type === 'row' ? ROWS[ctx.id].title : COLS[ctx.id].title;
        const nameB = ctx.type === 'row' ? ROWS[ctx.targetId].title : COLS[ctx.targetId].title;
        showToast(`${ctx.type === 'row' ? 'Строки' : 'Столбцы'} «${nameA}» и «${nameB}» поменяны местами`, 'swap');
      }
    }
  }

  /* ==========================================================================
     9. MACOS WINDOW DETAIL MODAL
     ========================================================================== */
  function openDetailModal(cellKey) {
    const [rowId, colId] = cellKey.split(':');
    const row = ROWS[rowId];
    const col = COLS[colId];
    const cell = CELLS[cellKey];

    const modal = document.getElementById('detail-modal');
    const rowBadge = document.getElementById('modal-row-badge');
    const colBadge = document.getElementById('modal-col-badge');
    const title = document.getElementById('modal-title');
    const subtitle = document.getElementById('modal-subtitle');
    const body = document.getElementById('modal-body');

    rowBadge.className = `tag ${row.tagCls}`;
    rowBadge.innerHTML = `<span class="tag-dot"></span><span>${row.title} · ${row.ru}</span>`;

    colBadge.className = `tag ${col.tagCls}`;
    colBadge.textContent = `${col.title} · ${col.ru}`;

    title.textContent = `${row.title} ${col.title}`;
    subtitle.textContent = cell.shortRu;

    const renderModalForm = (label, type, data) => {
      const cls = type === 'pos' ? 'form-pos' : type === 'neg' ? 'form-neg' : 'form-que';
      const sign = type === 'pos' ? '+' : type === 'neg' ? '−' : '?';
      return `
        <div class="modal-form-card ${cls}">
          <div class="modal-form-head">
            <div class="modal-form-title">
              <span class="form-sign">${sign}</span>
              <span>${label}</span>
            </div>
            <div class="modal-formula-pill">${data.formula}</div>
          </div>
          <div class="modal-examples-list">
            ${data.examples.map(ex => `
              <div class="${ex.html.includes('<i>to be:</i>') ? 'tobe ' : ''}modal-ex-row">
                <span class="ex-text">${ex.html}</span>
                <button type="button" data-modal-speak="${ex.speak.replace(/"/g, '&quot;')}" class="btn btn-xs btn-tinted modal-speak-btn">
                  ${iconSvg('volume', 13, 1.9)}
                  <span>Слушать</span>
                </button>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    };

    body.innerHTML = `
      <div class="modal-timeline-box">
        <div class="modal-section-kicker">Линия времени</div>
        ${getTimelineSVG(rowId, colId, true)}
      </div>

      <div>
        <div class="modal-section-kicker">Когда используется</div>
        <ul class="modal-usage-list">
          ${cell.whenToUse.map(item => `
            <li>
              <span class="modal-usage-dot"></span>
              <span>${item}</span>
            </li>
          `).join('')}
        </ul>
      </div>

      <div class="modal-forms-stack">
        ${renderModalForm('Утверждение', 'pos', cell.pos)}
        ${renderModalForm('Отрицание', 'neg', cell.neg)}
        ${renderModalForm('Вопрос', 'que', cell.que)}
      </div>

      <div>
        <div class="modal-section-kicker">Слова-маркеры</div>
        <div class="modal-markers-wrap">
          ${cell.markers.map(m => `<span class="tag tag-neutral">${m}</span>`).join('')}
        </div>
      </div>
    `;

    // Classify verb highlights inside modal so colors match legend tokens
    body.querySelectorAll('.verb-hl').forEach(el => {
      const t = el.textContent;
      el.classList.add(/ing$/i.test(t) ? 'hl-ing' : /ed$|found|V2|V3/i.test(t) ? 'hl-ed' : 'hl-base');
    });

    body.querySelectorAll('.modal-speak-btn').forEach(btn => {
      btn.addEventListener('click', () => speakText(btn.dataset.modalSpeak));
    });

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    document.getElementById('btn-close-modal').focus();
  }

  function closeDetailModal() {
    const modal = document.getElementById('detail-modal');
    if (!modal.classList.contains('open')) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  /* ==========================================================================
     10. GRID EVENTS, CONTROLS, HORIZONTAL LMB PAN, THEME & ACCORDIONS
     ========================================================================== */
  function initGridEvents() {
    const grid = document.getElementById('tenses-grid');
    const box = document.querySelector('.table-scroll');

    grid.addEventListener('pointerdown', e => {
      const h = e.target.closest('.drag-header');
      if (!h || e.button !== 0 || e.target.closest('button')) return;
      if (window.matchMedia('(max-width: 1179px)').matches) return;
      if (e.pointerType === 'mouse') e.preventDefault();
      dragCtx = {
        type: h.dataset.dragType,
        id: h.dataset.dragId,
        startX: e.clientX,
        startY: e.clientY,
        active: false,
        targetId: null
      };
      window.addEventListener('pointermove', onHeaderPointerMove);
      window.addEventListener('pointerup', onHeaderPointerUp);
      window.addEventListener('pointercancel', onHeaderPointerUp);
    });

    grid.addEventListener('click', e => {
      const t = sel => e.target.closest(sel);
      const speak = t('.speak-btn');
      const open = t('.open-modal-btn');
      const move = t('.mobile-move-row');
      const aspectBtn = t('.mobile-aspect-btn');
      const cell = t('.tense-cell');

      if (speak) return speakText(speak.dataset.speak);
      if (open) return openDetailModal(open.dataset.openModal);

      if (aspectBtn) {
        const colHeader = grid.querySelector(`.col-header[data-col="${aspectBtn.dataset.scrollCol}"]`);
        if (colHeader && box) {
          const left = colHeader.getBoundingClientRect().left - box.getBoundingClientRect().left + box.scrollLeft;
          box.scrollTo({ left, behavior: 'smooth' });
        }
        return;
      }

      if (move) {
        const i = state.rowOrder.indexOf(move.dataset.moveRow);
        const j = i + Number(move.dataset.dir);
        if (i < 0 || j < 0 || j >= state.rowOrder.length) return;
        [state.rowOrder[i], state.rowOrder[j]] = [state.rowOrder[j], state.rowOrder[i]];
        saveSettings();
        return renderGrid();
      }

      if (cell) {
        openDetailModal(cell.dataset.cellKey);
      }
    });

    if (box) {
      let scrollRaf = 0;
      box.addEventListener('scroll', () => {
        if (scrollRaf) return;
        scrollRaf = requestAnimationFrame(() => {
          scrollRaf = 0;
          syncMobileAspectNav();
        });
      }, { passive: true });
      window.addEventListener('resize', () => {
        requestAnimationFrame(() => {
          syncMobileAspectNav();
          repositionAllSegs(true);
        });
      }, { passive: true });
    }
  }

  function initHorizontalMousePan() {
    const box = document.querySelector('.table-scroll');
    if (!box) return;
    let drag = null;
    let suppressClick = false;
    let suppressTimer = 0;

    box.addEventListener('dragstart', e => e.preventDefault());

    box.addEventListener('pointerdown', e => {
      suppressClick = false;
      const compact = window.matchMedia('(max-width: 1179px)').matches;
      const skipHeader = !compact && e.target.closest('.drag-header');
      const onScrollbar = e.target === box && e.offsetY > box.clientHeight;
      if (
        e.pointerType === 'touch' ||
        e.button !== 0 ||
        e.target.closest('button') ||
        skipHeader ||
        onScrollbar ||
        box.scrollWidth <= box.clientWidth + 2
      ) return;
      e.preventDefault();
      drag = {
        id: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        startScrollLeft: box.scrollLeft,
        active: false,
        lockedOut: false
      };
    });

    window.addEventListener('pointermove', e => {
      if (!drag || e.pointerId !== drag.id) return;
      if (e.pointerType === 'mouse' && e.buttons === 0) return stop();
      if (drag.lockedOut) return;

      const dx = e.clientX - drag.startX;
      const dy = e.clientY - drag.startY;

      if (!drag.active) {
        if (Math.hypot(dx, dy) < 6) return;
        if (Math.abs(dy) > Math.abs(dx) * 1.4) {
          drag.lockedOut = true;
          suppressClick = true;
          return;
        }
        drag.active = true;
        suppressClick = true;
        box.classList.add('panning');
        try { box.setPointerCapture(drag.id); } catch (_) {}
      }

      const max = Math.max(0, box.scrollWidth - box.clientWidth);
      const raw = drag.startScrollLeft - (e.clientX - drag.startX);
      const next = Math.max(0, Math.min(max, raw));
      box.scrollLeft = next;
      if (raw !== next) {
        drag.startX = e.clientX;
        drag.startScrollLeft = next;
      }
    });

    function stop(e) {
      if (!drag) return;
      if (e && e.pointerId != null && e.pointerId !== drag.id) return;
      const hadMove = drag.active || drag.lockedOut;
      const id = drag.id;
      drag = null;
      box.classList.remove('panning');
      try { if (box.hasPointerCapture(id)) box.releasePointerCapture(id); } catch (_) {}
      if (hadMove) {
        clearTimeout(suppressTimer);
        suppressTimer = setTimeout(() => { suppressClick = false; }, 120);
      }
    }

    window.addEventListener('pointerup', stop);
    window.addEventListener('pointercancel', stop);
    window.addEventListener('blur', () => stop());

    box.addEventListener('click', e => {
      if (!suppressClick) return;
      suppressClick = false;
      e.preventDefault();
      e.stopPropagation();
    }, true);
  }

  function initThemeAndIsland() {
    const html = document.documentElement;
    const themeBtn = document.getElementById('theme-toggle-btn');
    const islandBar = document.getElementById('island-bar');
    const scrollTopBtn = document.getElementById('scroll-top-btn');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    let savedTheme = 'dark';
    try {
      const t = localStorage.getItem(THEME_KEY);
      if (t === 'light' || t === 'dark') savedTheme = t;
    } catch (_) {}
    html.setAttribute('data-theme', savedTheme);
    if (themeBtn) themeBtn.setAttribute('aria-pressed', String(savedTheme === 'light'));

    function applyTheme(mode) {
      html.setAttribute('data-theme', mode);
      if (themeBtn) themeBtn.setAttribute('aria-pressed', String(mode === 'light'));
      try { localStorage.setItem(THEME_KEY, mode); } catch (_) {}
    }

    function setTheme(mode) {
      if (html.getAttribute('data-theme') === mode) return;
      html.classList.add('theme-switching');
      if (document.startViewTransition && !prefersReducedMotion.matches) {
        const vt = document.startViewTransition(() => applyTheme(mode));
        vt.finished.finally(() => html.classList.remove('theme-switching'));
      } else {
        applyTheme(mode);
        requestAnimationFrame(() => requestAnimationFrame(() => html.classList.remove('theme-switching')));
      }
    }

    themeBtn?.addEventListener('click', () => {
      const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      setTheme(next);
    });

    scrollTopBtn?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    let tick = false;
    function onScroll() {
      if (tick) return;
      tick = true;
      requestAnimationFrame(() => {
        tick = false;
        const y = window.scrollY;
        islandBar?.classList.toggle('scrolled', y > 16);
        scrollTopBtn?.classList.toggle('visible', y > 240);
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Keep --island-h synced with floating header height across all viewports
    const islandWrap = document.getElementById('island-wrap');
    const filtersWrap = document.getElementById('header-filters-wrap');
    const filtersBar = document.getElementById('header-filters');
    const scrollLeftBtn = document.getElementById('hdr-scroll-left');
    const scrollRightBtn = document.getElementById('hdr-scroll-right');

    const syncFilterScrollCue = () => {
      if (!filtersWrap || !filtersBar) return;
      const maxScroll = filtersBar.scrollWidth - filtersBar.clientWidth;
      const canX = maxScroll > 4;
      filtersBar.classList.toggle('can-drag-x', canX);
      filtersWrap.classList.toggle('can-scroll-left', canX && filtersBar.scrollLeft > 4);
      filtersWrap.classList.toggle('can-scroll-right', canX && filtersBar.scrollLeft < maxScroll - 4);
    };

    const syncIslandHeight = () => {
      if (!islandWrap) return;
      const rect = islandWrap.getBoundingClientRect();
      const total = Math.ceil(rect.bottom);
      document.documentElement.style.setProperty('--island-h', `${total}px`);
      syncFilterScrollCue();
    };
    syncIslandHeight();
    if (islandWrap && 'ResizeObserver' in window) {
      new ResizeObserver(syncIslandHeight).observe(islandWrap);
    }
    if (filtersBar && 'ResizeObserver' in window) {
      new ResizeObserver(syncFilterScrollCue).observe(filtersBar);
    }
    filtersBar?.addEventListener('scroll', syncFilterScrollCue, { passive: true });
    scrollLeftBtn?.addEventListener('click', () => {
      filtersBar?.scrollBy({ left: -170, behavior: 'smooth' });
    });
    scrollRightBtn?.addEventListener('click', () => {
      filtersBar?.scrollBy({ left: 170, behavior: 'smooth' });
    });
    window.addEventListener('resize', syncIslandHeight, { passive: true });

    // Horizontal LMB drag-to-scroll directly over the header filters bar
    if (filtersBar) {
      let fDrag = null;
      let suppressFilterClick = false;
      let suppressFilterTimer = 0;

      filtersBar.addEventListener('dragstart', e => e.preventDefault());
      filtersBar.addEventListener('pointerdown', e => {
        suppressFilterClick = false;
        if (
          e.pointerType === 'touch' ||
          e.button !== 0 ||
          filtersBar.scrollWidth <= filtersBar.clientWidth + 4
        ) return;
        fDrag = {
          id: e.pointerId,
          startX: e.clientX,
          startScrollLeft: filtersBar.scrollLeft,
          active: false
        };
      });

      window.addEventListener('pointermove', e => {
        if (!fDrag || e.pointerId !== fDrag.id) return;
        if (e.pointerType === 'mouse' && e.buttons === 0) return stopFilterDrag();
        const dx = e.clientX - fDrag.startX;
        if (!fDrag.active) {
          if (Math.abs(dx) < 5) return;
          fDrag.active = true;
          suppressFilterClick = true;
          closeHeaderDropdown();
          filtersBar.classList.add('is-panning');
          try { filtersBar.setPointerCapture(fDrag.id); } catch (_) {}
        }
        const max = Math.max(0, filtersBar.scrollWidth - filtersBar.clientWidth);
        const next = Math.max(0, Math.min(max, fDrag.startScrollLeft - dx));
        filtersBar.scrollLeft = next;
      });

      function stopFilterDrag(e) {
        if (!fDrag) return;
        if (e && e.pointerId != null && e.pointerId !== fDrag.id) return;
        const wasActive = fDrag.active;
        const id = fDrag.id;
        fDrag = null;
        filtersBar.classList.remove('is-panning');
        try { if (filtersBar.hasPointerCapture(id)) filtersBar.releasePointerCapture(id); } catch (_) {}
        if (wasActive) {
          clearTimeout(suppressFilterTimer);
          suppressFilterTimer = setTimeout(() => { suppressFilterClick = false; }, 120);
        }
      }

      window.addEventListener('pointerup', stopFilterDrag);
      window.addEventListener('pointercancel', stopFilterDrag);
      window.addEventListener('blur', () => stopFilterDrag());

      filtersBar.addEventListener('click', e => {
        if (!suppressFilterClick) return;
        suppressFilterClick = false;
        e.preventDefault();
        e.stopPropagation();
      }, true);
    }
  }

  function initControlsAndRules() {
    // Header dropdown filter triggers
    document.querySelectorAll('[data-dropdown]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        openHeaderDropdown(btn.dataset.dropdown, btn);
      });
    });

    const ddMenu = document.getElementById('hdr-dropdown-menu');
    ddMenu?.addEventListener('click', e => {
      const opt = e.target.closest('.hdr-dd-opt');
      if (!opt) return;
      const cfg = DROPDOWN_CONFIG[opt.dataset.ddKey];
      if (!cfg) return;
      const nextVal = opt.dataset.ddVal;
      // Clicking the already-selected highlight toggles it back to 'all'
      state[cfg.stateKey] = (opt.dataset.ddKey === 'hl' && state.hl === nextVal && nextVal !== 'all')
        ? 'all'
        : nextVal;
      closeHeaderDropdown();
      syncToolbarUI();
      saveSettings();
      renderGrid();
    });

    document.addEventListener('click', e => {
      if (openDropdownKey && !e.target.closest('#hdr-dropdown-menu') && !e.target.closest('[data-dropdown]')) {
        closeHeaderDropdown();
      }
    });
    window.addEventListener('scroll', () => {
      if (openDropdownKey) closeHeaderDropdown();
    }, { passive: true });
    window.addEventListener('resize', () => {
      if (openDropdownKey) closeHeaderDropdown();
    }, { passive: true });

    document.getElementById('btn-toggle-examples')?.addEventListener('click', () => {
      state.showExamples = !state.showExamples;
      syncToolbarUI();
      saveSettings();
      renderGrid();
    });

    document.getElementById('btn-toggle-markers')?.addEventListener('click', () => {
      state.showMarkers = !state.showMarkers;
      syncToolbarUI();
      saveSettings();
      renderGrid();
    });

    document.getElementById('btn-toggle-usage')?.addEventListener('click', () => {
      state.showUsage = !state.showUsage;
      syncToolbarUI();
      saveSettings();
      renderGrid();
    });

    document.getElementById('btn-save-settings')?.addEventListener('click', () => {
      const ok = saveSettings();
      showToast(ok ? 'Настройки сохранены (также сохраняются автоматически)' : 'Не удалось сохранить настройки', ok ? 'green' : 'amber');
    });

    // Guarantee automatic persistence before leaving/reloading page
    window.addEventListener('beforeunload', saveSettings);
    window.addEventListener('pagehide', saveSettings);

    // Silky Accordions — on desktop (>820px) clicking either rule opens/closes both columns together
    document.querySelectorAll('[data-accordion] .acc-trigger').forEach(trig => {
      trig.addEventListener('click', () => {
        const acc = trig.closest('[data-accordion]');
        const item = trig.closest('.acc-item');
        const willOpen = !item.classList.contains('open');
        const targets = window.matchMedia('(min-width: 821px)').matches && acc
          ? Array.from(acc.querySelectorAll('.acc-item'))
          : [item];
        targets.forEach(el => {
          el.classList.toggle('open', willOpen);
          const btn = el.querySelector('.acc-trigger');
          if (btn) btn.setAttribute('aria-expanded', String(willOpen));
        });
      });
    });

    // Global "to be" toggle (active only when examples are enabled; auto-saved in state)
    const btnBe = document.getElementById('btn-toggle-be');
    const setGlobalBe = hidden => {
      state.hideBe = Boolean(hidden);
      syncBeButtonUI();
      saveSettings();
      try { localStorage.setItem('tenses_peitho_hide_be', hidden ? '1' : ''); } catch (_) {}
    };
    syncBeButtonUI();
    btnBe?.addEventListener('click', () => {
      if (!state.showExamples) return;
      setGlobalBe(!state.hideBe);
    });

    // Modal close handlers
    document.getElementById('btn-close-modal')?.addEventListener('click', closeDetailModal);
    document.getElementById('tl-close-modal')?.addEventListener('click', closeDetailModal);
    document.getElementById('detail-modal')?.addEventListener('click', e => {
      if (e.target.id === 'detail-modal') closeDetailModal();
    });

    // Reset button (also resets grammar highlight, usage toggle, and to-be toggle)
    const resetAll = () => {
      closeHeaderDropdown();
      state.rowOrder = [...DEFAULT_ROW_ORDER];
      state.colOrder = [...DEFAULT_COL_ORDER];
      state.colFilter = 'all';
      state.timeFilter = 'all';
      state.formFilter = 'all';
      state.hl = 'all';
      state.showExamples = true;
      state.showMarkers = true;
      state.showUsage = true;
      state.hideBe = false;
      setGlobalBe(false);
      syncToolbarUI();
      saveSettings();
      renderGrid();
      showToast('Порядок и фильтры сброшены по умолчанию', 'green');
    };
    document.getElementById('island-reset-btn')?.addEventListener('click', resetAll);
  }

  /* ==========================================================================
     11. VISUAL ELEMENT COMMENTING & VOICE DICTATION SYSTEM
     ========================================================================== */
  function initCommentSystem() {
    const COMMENTS_KEY = 'compentable_peitho_comments_v1';
    const btnMode = document.getElementById('btn-comment-mode');
    const btnDrawer = document.getElementById('btn-comments-drawer');
    const badgeEl = document.getElementById('comment-count-badge');
    const hoverBox = document.getElementById('comment-hover-box');
    const hoverLabel = document.getElementById('comment-hover-label');
    const pinsLayer = document.getElementById('comment-pins-layer');
    const hud = document.getElementById('comment-mode-hud');
    const hudCount = document.getElementById('hud-count');
    const hudOpenDrawer = document.getElementById('hud-open-drawer');
    const hudExit = document.getElementById('hud-exit-mode');

    const popover = document.getElementById('comment-popover');
    const cpTargetName = document.getElementById('cp-target-name');
    const cpTargetSel = document.getElementById('cp-target-sel');
    const textarea = document.getElementById('comment-textarea');
    const voiceBtn = document.getElementById('comment-voice-btn');
    const voiceLbl = document.getElementById('comment-voice-lbl');
    const voiceStatus = document.getElementById('comment-voice-status');
    const cpCloseBtn = document.getElementById('cp-close-btn');
    const cpCancelBtn = document.getElementById('cp-cancel-btn');
    const cpSaveBtn = document.getElementById('cp-save-btn');
    const cpDeleteBtn = document.getElementById('cp-delete-btn');

    const drawerBackdrop = document.getElementById('comment-drawer-backdrop');
    const drawerList = document.getElementById('drawer-list');
    const drawerCountTag = document.getElementById('drawer-count-tag');
    const drawerCloseBtn = document.getElementById('drawer-close-btn');
    const drawerClearBtn = document.getElementById('drawer-clear-btn');
    const drawerCopyBtn = document.getElementById('drawer-copy-btn');

    let commentMode = false;
    let comments = [];
    let editingId = null;
    let activeTarget = null;

    // Web Speech API state
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    let recognition = null;
    let isRecording = false;
    let voiceBaseText = '';
    let voiceFinalized = '';

    function loadComments() {
      try {
        const raw = localStorage.getItem(COMMENTS_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) comments = parsed;
        }
      } catch (_) {}
    }

    function saveComments() {
      try { localStorage.setItem(COMMENTS_KEY, JSON.stringify(comments)); } catch (_) {}
    }

    function stopVoice() {
      isRecording = false;
      if (recognition) {
        try { recognition.onend = null; recognition.stop(); } catch (_) {}
        recognition = null;
      }
      if (voiceBtn) {
        voiceBtn.classList.remove('is-recording');
        voiceBtn.setAttribute('aria-pressed', 'false');
      }
      if (voiceLbl) voiceLbl.textContent = 'Диктовать';
      if (voiceStatus && voiceStatus.textContent.startsWith('Слушаю')) {
        voiceStatus.textContent = 'Ctrl+Enter — сохранить';
      }
    }

    function toggleVoice() {
      if (isRecording) {
        stopVoice();
        return;
      }
      if (!SpeechRec) {
        if (voiceStatus) voiceStatus.textContent = 'Голос доступен в Chrome / Edge / Safari';
        showToast('Голосовой ввод не поддерживается в этом браузере', 'amber');
        return;
      }
      try {
        const rec = new SpeechRec();
        rec.lang = 'ru-RU';
        rec.continuous = true;
        rec.interimResults = true;
        voiceBaseText = textarea.value.trim();
        voiceFinalized = '';
        recognition = rec;
        isRecording = true;

        voiceBtn.classList.add('is-recording');
        voiceBtn.setAttribute('aria-pressed', 'true');
        voiceLbl.textContent = 'Остановить';
        voiceStatus.textContent = 'Слушаю… говорите';

        rec.onresult = event => {
          let interim = '';
          let newlyFinal = '';
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const tr = event.results[i][0].transcript;
            if (event.results[i].isFinal) newlyFinal += tr + ' ';
            else interim += tr;
          }
          if (newlyFinal) voiceFinalized += newlyFinal;
          const combined = [voiceBaseText, (voiceFinalized + interim).trim()].filter(Boolean).join(' ');
          textarea.value = combined;
          textarea.scrollTop = textarea.scrollHeight;
        };

        rec.onerror = event => {
          const msg = event.error === 'not-allowed'
            ? 'Нет доступа к микрофону'
            : event.error === 'no-speech'
              ? 'Речь не распознана'
              : 'Ошибка микрофона';
          voiceStatus.textContent = msg;
          stopVoice();
        };

        rec.onend = () => {
          if (isRecording) stopVoice();
        };

        rec.start();
      } catch (_) {
        stopVoice();
        showToast('Не удалось запустить микрофон', 'amber');
      }
    }

    function findCommentableTarget(rawEl) {
      if (!rawEl || rawEl.nodeType !== 1) return null;
      if (rawEl.closest('.comment-ui') || rawEl.closest('.comment-ui-btn')) return null;
      const selector = [
        '[data-comment-label]',
        '.tense-cell',
        '.col-header',
        '.row-header',
        '.desktop-corner',
        '.k',
        '.acc-item',
        '.island-bar',
        '#legend',
        '.page-intro'
      ].join(',');
      return rawEl.closest(selector) || rawEl;
    }

    function buildStableSelector(el) {
      if (!el) return '';
      if (el.dataset.cellKey) return `.tense-cell[data-cell-key="${el.dataset.cellKey}"]`;
      if (el.classList.contains('col-header') && el.dataset.col) return `.col-header[data-col="${el.dataset.col}"]`;
      if (el.classList.contains('row-header') && el.dataset.row) return `.row-header[data-row="${el.dataset.row}"]`;
      if (el.classList.contains('k') && el.dataset.k) return `.k[data-k="${el.dataset.k}"]`;
      if (el.id) return `#${el.id}`;
      if (el.classList.contains('brand')) return '.brand';
      if (el.classList.contains('desktop-corner')) return '.desktop-corner';
      if (el.classList.contains('page-intro')) return '.page-intro';
      const cls = Array.from(el.classList).slice(0, 2).join('.');
      return cls ? `${el.tagName.toLowerCase()}.${cls}` : el.tagName.toLowerCase();
    }

    function describeTarget(el) {
      if (!el) return 'Элемент страницы';
      if (el.dataset.commentLabel) return el.dataset.commentLabel;
      if (el.dataset.cellKey) {
        const [r, c] = el.dataset.cellKey.split(':');
        return `Карточка: ${ROWS[r]?.title || r} ${COLS[c]?.title || c}`;
      }
      if (el.classList.contains('col-header') && el.dataset.col) {
        return `Аспект: ${COLS[el.dataset.col]?.title || el.dataset.col}`;
      }
      if (el.classList.contains('row-header') && el.dataset.row) {
        return `Время: ${ROWS[el.dataset.row]?.title || el.dataset.row}`;
      }
      if (el.classList.contains('k') && el.dataset.k) {
        const b = el.querySelector('b')?.textContent || el.dataset.k;
        return `Легенда: ${b}`;
      }
      if (el.id === 's-rule') return 'Правило: Где нужна s';
      if (el.id === 'be-rule') return 'Правило: Где нужен to be';
      if (el.classList.contains('desktop-corner')) return 'Угол таблицы (Matrix · 12)';
      if (el.id === 'legend') return 'Панель легенды окончаний';
      if (el.id === 'island-bar') return 'Шапка сайта';
      const text = (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 36);
      return text || el.tagName.toLowerCase();
    }

    function syncCountsAndPins() {
      const count = comments.length;
      if (badgeEl) {
        badgeEl.textContent = String(count);
        badgeEl.hidden = count === 0;
      }
      if (hudCount) hudCount.textContent = String(count);
      if (drawerCountTag) drawerCountTag.textContent = String(count);
      if (btnDrawer) btnDrawer.hidden = count === 0;
      renderPins();
      if (!drawerBackdrop.hidden) renderDrawerList();
    }

    function renderPins() {
      if (!pinsLayer) return;
      if (!commentMode || comments.length === 0) {
        pinsLayer.hidden = true;
        pinsLayer.innerHTML = '';
        return;
      }
      pinsLayer.hidden = false;
      const frag = document.createDocumentFragment();
      comments.forEach((c, idx) => {
        let el = null;
        try { el = document.querySelector(c.selector); } catch (_) {}
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) return;
        const pin = document.createElement('button');
        pin.type = 'button';
        pin.className = 'comment-pin comment-ui-btn';
        pin.textContent = String(idx + 1);
        pin.title = `${c.targetName}: ${c.text}`;
        pin.style.left = `${Math.max(14, Math.min(window.innerWidth - 14, rect.right - 8))}px`;
        pin.style.top = `${Math.max(14, Math.min(window.innerHeight - 14, rect.top + 8))}px`;
        pin.addEventListener('click', e => {
          e.stopPropagation();
          openPopover(el, c, rect.right, rect.top);
        });
        frag.appendChild(pin);
      });
      pinsLayer.innerHTML = '';
      pinsLayer.appendChild(frag);
    }

    function openPopover(el, existingComment = null, clickX = null, clickY = null) {
      stopVoice();
      closeHeaderDropdown();
      hoverBox.hidden = true;

      editingId = existingComment ? existingComment.id : null;
      const targetName = existingComment ? existingComment.targetName : describeTarget(el);
      const selector = existingComment ? existingComment.selector : buildStableSelector(el);
      activeTarget = { el, targetName, selector };

      cpTargetName.textContent = targetName;
      cpTargetSel.textContent = selector;
      textarea.value = existingComment ? existingComment.text : '';
      cpDeleteBtn.hidden = !existingComment;
      voiceStatus.textContent = 'Ctrl+Enter — сохранить';

      popover.hidden = false;
      const pw = popover.offsetWidth || 340;
      const ph = popover.offsetHeight || 230;
      let left, top;
      if (window.innerWidth <= 560) {
        left = Math.max(10, (window.innerWidth - pw) / 2);
        top = Math.max(66, Math.min(window.innerHeight - ph - 74, (window.innerHeight - ph) / 2));
      } else {
        const rect = el ? el.getBoundingClientRect() : { left: window.innerWidth / 2, bottom: window.innerHeight / 2 };
        const baseX = clickX != null ? clickX + 12 : rect.left;
        const baseY = clickY != null ? clickY + 12 : rect.bottom + 8;
        left = Math.max(12, Math.min(baseX, window.innerWidth - pw - 12));
        top = Math.max(12, Math.min(baseY, window.innerHeight - ph - 70));
      }
      popover.style.left = `${left}px`;
      popover.style.top = `${top}px`;
      textarea.focus();
    }

    function closePopover() {
      stopVoice();
      popover.hidden = true;
      editingId = null;
      activeTarget = null;
    }

    function saveCurrentComment() {
      stopVoice();
      const text = textarea.value.trim();
      if (!text) {
        textarea.focus();
        showToast('Введите или надиктуйте текст правки', 'amber');
        return;
      }
      if (editingId) {
        const item = comments.find(c => c.id === editingId);
        if (item) item.text = text;
        showToast('Правка обновлена', 'green');
      } else if (activeTarget) {
        comments.push({
          id: `c_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          targetName: activeTarget.targetName,
          selector: activeTarget.selector,
          text,
          viewport: `${window.innerWidth}×${window.innerHeight}`,
          createdAt: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })
        });
        showToast('Правка сохранена', 'green');
      }
      saveComments();
      closePopover();
      syncCountsAndPins();
    }

    function setCommentMode(on) {
      commentMode = on;
      document.body.classList.toggle('comment-mode', on);
      btnMode?.classList.toggle('is-comment-active', on);
      btnMode?.setAttribute('aria-pressed', String(on));
      hud.hidden = !on;
      if (!on) {
        hoverBox.hidden = true;
        closePopover();
      } else {
        closeHeaderDropdown();
        showToast('Режим правок включён: нажмите на любой элемент', 'blue');
      }
      syncCountsAndPins();
    }

    function renderDrawerList() {
      if (!drawerList) return;
      if (comments.length === 0) {
        drawerList.innerHTML = '<div class="drawer-empty">Пока нет ни одной правки.<br>Нажмите «Правки» в шапке и кликните по любому элементу на странице.</div>';
        return;
      }
      drawerList.innerHTML = comments.map((c, idx) => `
        <div class="drawer-item" data-cid="${c.id}">
          <div class="drawer-item-top">
            <span class="drawer-item-num">${idx + 1}</span>
            <span class="drawer-item-target" title="${c.targetName}">${c.targetName}</span>
          </div>
          <div class="drawer-item-text"></div>
          <div class="drawer-item-meta">
            <span class="drawer-item-time">${c.createdAt || ''} · ${c.viewport || ''}</span>
            <div class="drawer-item-btns">
              <button type="button" class="btn btn-xs btn-ghost comment-ui-btn" data-c-act="locate">Найти</button>
              <button type="button" class="btn btn-xs btn-ghost comment-ui-btn" data-c-act="edit">Изм.</button>
              <button type="button" class="btn btn-xs btn-ghost comment-ui-btn" data-c-act="del" style="color:var(--danger-text)">Удалить</button>
            </div>
          </div>
        </div>
      `).join('');

      comments.forEach(c => {
        const textNode = drawerList.querySelector(`.drawer-item[data-cid="${c.id}"] .drawer-item-text`);
        if (textNode) textNode.textContent = c.text;
      });
    }

    function openDrawer() {
      closePopover();
      closeHeaderDropdown();
      renderDrawerList();
      drawerBackdrop.hidden = false;
    }

    function closeDrawer() {
      drawerBackdrop.hidden = true;
    }

    function copyCommentsToClipboard() {
      if (comments.length === 0) {
        showToast('Нет правок для копирования', 'amber');
        return;
      }
      const lines = [
        `### Правки по сайту (Compentable · ${window.innerWidth}×${window.innerHeight})`,
        ...comments.map((c, i) => `${i + 1}. **[${c.targetName}]** (\`${c.selector}\`) — ${c.text}`)
      ];
      const out = lines.join('\n');
      const done = () => showToast(`Скопировано ${comments.length} прав. — можно вставить в чат`, 'green');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(out).then(done).catch(() => {
          const ta = document.createElement('textarea');
          ta.value = out;
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand('copy'); done(); } catch (_) {}
          ta.remove();
        });
      } else {
        const ta = document.createElement('textarea');
        ta.value = out;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); done(); } catch (_) {}
        ta.remove();
      }
    }

    // Event wiring
    btnMode?.addEventListener('click', () => setCommentMode(!commentMode));
    btnDrawer?.addEventListener('click', openDrawer);
    hudOpenDrawer?.addEventListener('click', openDrawer);
    hudExit?.addEventListener('click', () => setCommentMode(false));

    cpCloseBtn?.addEventListener('click', closePopover);
    cpCancelBtn?.addEventListener('click', closePopover);
    cpSaveBtn?.addEventListener('click', saveCurrentComment);
    cpDeleteBtn?.addEventListener('click', () => {
      if (!editingId) return;
      comments = comments.filter(c => c.id !== editingId);
      saveComments();
      closePopover();
      syncCountsAndPins();
      showToast('Правка удалена', 'amber');
    });
    voiceBtn?.addEventListener('click', toggleVoice);
    textarea?.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        saveCurrentComment();
      }
    });

    drawerCloseBtn?.addEventListener('click', closeDrawer);
    drawerBackdrop?.addEventListener('click', e => {
      if (e.target === drawerBackdrop) closeDrawer();
    });
    drawerClearBtn?.addEventListener('click', () => {
      if (comments.length === 0) return;
      comments = [];
      saveComments();
      syncCountsAndPins();
      showToast('Все правки очищены', 'amber');
    });
    drawerCopyBtn?.addEventListener('click', copyCommentsToClipboard);

    drawerList?.addEventListener('click', e => {
      const btn = e.target.closest('[data-c-act]');
      if (!btn) return;
      const itemEl = btn.closest('.drawer-item');
      const c = comments.find(x => x.id === itemEl?.dataset.cid);
      if (!c) return;
      const act = btn.dataset.cAct;
      if (act === 'del') {
        comments = comments.filter(x => x.id !== c.id);
        saveComments();
        syncCountsAndPins();
        showToast('Правка удалена', 'amber');
      } else if (act === 'edit') {
        closeDrawer();
        let el = null;
        try { el = document.querySelector(c.selector); } catch (_) {}
        openPopover(el, c);
      } else if (act === 'locate') {
        closeDrawer();
        let el = null;
        try { el = document.querySelector(c.selector); } catch (_) {}
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          el.classList.add('comment-flash-ring');
          setTimeout(() => el.classList.remove('comment-flash-ring'), 1600);
        } else {
          showToast('Элемент сейчас скрыт фильтрами', 'amber');
        }
      }
    });

    // Hover highlight in Comment Mode
    document.addEventListener('pointermove', e => {
      if (!commentMode || !popover.hidden || !drawerBackdrop.hidden) {
        hoverBox.hidden = true;
        return;
      }
      const target = findCommentableTarget(e.target);
      if (!target) {
        hoverBox.hidden = true;
        return;
      }
      const rect = target.getBoundingClientRect();
      hoverBox.style.left = `${rect.left}px`;
      hoverBox.style.top = `${rect.top}px`;
      hoverBox.style.width = `${rect.width}px`;
      hoverBox.style.height = `${rect.height}px`;
      hoverLabel.textContent = describeTarget(target);
      hoverLabel.style.top = rect.top < 32 ? `${rect.height + 4}px` : '-26px';
      hoverBox.hidden = false;
    }, { passive: true });

    // Capture-phase click interception in Comment Mode
    document.addEventListener('click', e => {
      if (!commentMode) return;
      if (e.target.closest('.comment-ui') || e.target.closest('.comment-ui-btn')) return;
      const target = findCommentableTarget(e.target);
      if (!target) return;
      e.preventDefault();
      e.stopPropagation();
      openPopover(target, null, e.clientX, e.clientY);
    }, true);

    // Reposition pins on scroll / resize
    let pinRaf = 0;
    const schedulePins = () => {
      if (!commentMode || pinRaf) return;
      pinRaf = requestAnimationFrame(() => {
        pinRaf = 0;
        renderPins();
      });
    };
    window.addEventListener('scroll', schedulePins, { passive: true });
    window.addEventListener('resize', schedulePins, { passive: true });

    // Global keyboard shortcuts (Alt+C & Escape hierarchy)
    window.addEventListener('keydown', e => {
      if (e.altKey && (e.key === 'c' || e.key === 'C' || e.key === 'с' || e.key === 'С')) {
        e.preventDefault();
        setCommentMode(!commentMode);
        return;
      }
      if (e.key === 'Escape') {
        if (!popover.hidden) return closePopover();
        if (!drawerBackdrop.hidden) return closeDrawer();
        if (openDropdownKey) return closeHeaderDropdown();
        if (dragCtx) {
          dragCtx = null;
          window.removeEventListener('pointermove', onHeaderPointerMove);
          window.removeEventListener('pointerup', onHeaderPointerUp);
          window.removeEventListener('pointercancel', onHeaderPointerUp);
          clearDragVisuals();
          return;
        }
        const modal = document.getElementById('detail-modal');
        if (modal?.classList.contains('open')) return closeDetailModal();
        if (commentMode) setCommentMode(false);
      }
    });

    loadComments();
    syncCountsAndPins();
  }

  /* ==========================================================================
     12. BOOTSTRAP
     ========================================================================== */
  loadSavedSettings();
  initThemeAndIsland();
  initControlsAndRules();
  initGridEvents();
  initHorizontalMousePan();
  renderGrid();
  syncToolbarUI();
  initCommentSystem();
})();
