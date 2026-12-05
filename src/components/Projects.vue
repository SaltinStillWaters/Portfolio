<template>
  <div class="projects wrap">
    <p class="eyebrow">Selected work</p>
    <h2 class="section-title">Projects</h2>
    <p class="section-lead">Products, a thesis and a few things built from scratch. Click a card for demos and details.</p>

    <div class="grid">
      <article
        v-for="(project, i) in projects"
        :key="project.title"
        :aria-label="`Open ${project.title}`"
        class="card"
        :class="{ featured: i === 0 }"
        role="button"
        tabindex="0"
        @click="emit('select', i)"
        @keydown.enter.space.prevent="emit('select', i)"
      >
        <span v-if="i === 0" class="badge">★ Featured</span>

        <div class="thumb">
          <img :alt="`${project.title} preview`" loading="lazy" :src="project.image">
        </div>

        <div class="body">
          <p class="meta">{{ project.meta }}</p>
          <h3>{{ project.title }}</h3>
          <p class="summary">{{ project.summary }}</p>

          <ul class="tags">
            <li v-for="tag in project.tags" :key="tag">{{ tag }}</li>
          </ul>

          <span aria-hidden="true" class="open">View project →</span>
        </div>
      </article>
    </div>
  </div>
</template>

<script setup lang="ts">
  const emit = defineEmits<{
    (e: 'select', id: number): void
  }>()

  // Order must match the projects list in ProjectOverlay.vue
  const projects = [
    {
      title: 'Paiflow',
      meta: 'Lead Developer · 2026 – Present',
      summary: 'Drag-and-drop platform for designing and automating payment flows on the Stellar blockchain. Funded by a ₱300,000 Stellar Community Fund grant.',
      tags: ['Rust (Soroban)', 'Next.js', 'TypeScript', 'PostgreSQL'],
      image: '/PaiflowCover.png',
    },
    {
      title: 'TalkBoard',
      meta: 'ML Lead · Thesis, 2025',
      summary: 'Voice-controlled math whiteboard. 2nd Best Thesis in the BSCS batch and Top Thesis in Education.',
      tags: ['Python', 'Whisper', 'DistilBERT'],
      image: '/TalkboardPoster.png',
    },
    {
      title: 'Grocery POS & Inventory',
      meta: 'Lead Developer · Launching soon',
      summary: 'POS and inventory system for grocery stores that runs on the store\'s local network.',
      tags: ['NestJS', 'MongoDB', 'Vue 3', 'Docker'],
      image: '/POS.avif',
    },
    {
      title: 'Flappy Bird, no engine',
      meta: 'Team of 4',
      summary: 'A Flappy Bird-style game built from scratch with C++ and OpenGL, without a game engine.',
      tags: ['C++', 'OpenGL', 'GLUT'],
      image: '/Flappybird.webp',
    },
    {
      title: 'Quiz Reviewer Aggregator',
      meta: 'Sole Developer · 2024',
      summary: 'Browser extension that turns Canvas LMS practice assessments into study reviewers in Google Sheets.',
      tags: ['TypeScript', 'Canvas LMS API', 'Google Sheets API'],
      image: '/FACompiler.png',
    },
    {
      title: 'Chess',
      meta: 'With a partner',
      summary: 'Two-player desktop chess in Java Swing with full rules, castling and en passant.',
      tags: ['Java', 'Swing', 'MVC'],
      image: '/Chess.webp',
    },
  ]
</script>

<style scoped>
.projects { padding: 96px 24px; }

.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  margin-top: 48px;
}

.card {
  display: flex;
  flex-direction: column;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  overflow: hidden;
  cursor: pointer;
  transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease;
}

.card:hover,
.card:focus-visible {
  transform: translateY(-4px);
  border-color: var(--ink);
  box-shadow: 0 18px 40px rgba(21, 23, 28, .08);
}

.thumb {
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: #ece9e1;
}

/* Featured: same size as the others, framed in moving metallic gold */
@property --sheen {
  syntax: '<angle>';
  initial-value: 0deg;
  inherits: false;
}

.card.featured {
  position: relative;
  border: 4px solid transparent;
  background:
    linear-gradient(var(--surface), var(--surface)) padding-box,
    conic-gradient(
      from var(--sheen),
      #8a6212, #d4a017, #fff2b3, #e6b422, #9c6f10, #d4a017, #fff6c9, #b8860b, #8a6212
    ) border-box;
  box-shadow:
    0 0 0 1px rgba(255, 236, 170, .35) inset,
    0 0 16px rgba(230, 180, 34, .4),
    0 0 44px rgba(212, 160, 23, .26),
    0 0 96px rgba(212, 160, 23, .14),
    0 22px 56px rgba(140, 98, 18, .18);
  animation: sheen 6s linear infinite;
}

.card.featured:hover,
.card.featured:focus-visible {
  border-color: transparent;
  box-shadow:
    0 0 0 1px rgba(255, 236, 170, .5) inset,
    0 0 22px rgba(240, 190, 40, .55),
    0 0 60px rgba(212, 160, 23, .38),
    0 0 120px rgba(212, 160, 23, .22),
    0 26px 64px rgba(140, 98, 18, .25);
}

@keyframes sheen {
  to { --sheen: 360deg; }
}

.badge {
  position: absolute;
  top: 12px;
  left: 12px;
  z-index: 2;
  padding: 5px 12px;
  border-radius: 999px;
  background: linear-gradient(135deg, #b8860b, #f5d061 45%, #fff3b8 55%, #d4a017);
  color: #3d2a00;
  font-family: var(--mono);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: .06em;
  text-transform: uppercase;
  box-shadow: 0 4px 14px rgba(140, 98, 18, .35), 0 0 0 1px rgba(255, 255, 255, .4) inset;
  overflow: hidden;
}

/* light sweep that glints across the badge every few seconds */
.badge::after {
  content: '';
  position: absolute;
  inset: -2px auto -2px 0;
  width: 40%;
  background: linear-gradient(100deg, transparent, rgba(255, 255, 255, .85) 50%, transparent);
  transform: translateX(-150%) skewX(-20deg);
  animation: badge-glint 3.5s ease-in-out infinite;
  pointer-events: none;
}

@keyframes badge-glint {
  0%, 55% { transform: translateX(-150%) skewX(-20deg); }
  85%, 100% { transform: translateX(350%) skewX(-20deg); }
}

@media (prefers-reduced-motion: reduce) {
  .card.featured { animation: none; }
  .badge::after { display: none; }
}

.thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform .4s ease;
}

.card:hover .thumb img { transform: scale(1.04); }

.body {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 22px 24px 24px;
}

.meta {
  font-family: var(--mono);
  font-size: 12px;
  color: var(--muted);
  margin: 0;
}

.body h3 {
  font-size: 21px;
  font-weight: 700;
  margin: 8px 0 0;
}


.summary {
  margin: 10px 0 0;
  color: var(--ink-2);
  line-height: 1.6;
  font-size: 15px;
}

.tags {
  list-style: none;
  padding: 0;
  margin: 16px 0 0;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.tags li {
  font-size: 12px;
  font-weight: 500;
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--bg);
  border: 1px solid var(--line);
}

.open {
  margin-top: auto;
  padding-top: 18px;
  font-weight: 600;
  font-size: 14px;
  color: var(--primary);
}

@media (max-width: 960px) {
  .grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 640px) {
  .projects { padding: 72px 20px; }
  .grid { grid-template-columns: 1fr; }
}
</style>
