<template>
  <div class="hero wrap">
    <div class="hero-text">
      <p class="eyebrow">Software Developer · Manila, PH</p>

      <h1 class="hero-title">
        Hi, I'm Mychal.<br>
        I build <span class="accent">full-stack</span> and <span class="accent">Web3</span> products end to end.
      </h1>

      <p class="hero-lead">
        Cum Laude Computer Science graduate (top 4% of 835). Lead developer of
        Paiflow, a Stellar payments platform awarded a ₱300,000 Stellar Community
        Fund grant, and 3-time hackathon winner.
      </p>

      <div class="hero-actions">
        <a class="btn btn-primary" download href="/Resume.pdf" target="_blank">
          Download resume <span aria-hidden="true">↓</span>
        </a>
        <a class="btn btn-ghost" href="#contact">Get in touch</a>
      </div>

      <dl class="stats">
        <div>
          <dt>₱300K</dt>
          <dd>Stellar Community Fund grant</dd>
        </div>
        <div>
          <dt>3×</dt>
          <dd>Hackathon winner</dd>
        </div>
        <div>
          <dt>Top 4%</dt>
          <dd>Cum Laude, BS Computer Science</dd>
        </div>
      </dl>
    </div>

    <div class="hero-photo">
      <div aria-hidden="true" class="photo-bg" />
      <img
        alt="Portrait of Mychal Andres Pejana"
        class="portrait"
        src="@/assets/images/portrait.webp"
      >
    </div>
  </div>
</template>

<style scoped>
.hero {
  min-height: calc(92vh / var(--page-zoom));
  display: grid;
  grid-template-columns: 1.25fr 1fr;
  align-items: center;
  gap: 48px;
  padding-top: calc(var(--header-height) + 48px);
  padding-bottom: 64px;
}

.hero-title {
  font-size: clamp(36px, calc(5.6vw / var(--page-zoom)), 62px);
  font-weight: 800;
  line-height: 1.06;
  margin: 0;
}

.accent { color: var(--primary); }

.hero-lead {
  margin-top: 24px;
  font-size: 18px;
  line-height: 1.65;
  color: var(--ink-2);
  max-width: 560px;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 32px;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 26px;
  border-radius: 999px;
  font-weight: 600;
  text-decoration: none;
  transition: background-color .2s ease, color .2s ease, transform .2s ease;
}

.btn:hover { transform: translateY(-2px); }

.btn-primary { background: var(--ink); color: #fff; }
.btn-primary:hover { background: var(--primary); }

.btn-ghost { border: 1.5px solid var(--ink); color: var(--ink); }
.btn-ghost:hover { background: var(--ink); color: #fff; }

.stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  margin-top: 48px;
  padding-top: 28px;
  border-top: 1px solid var(--line);
}

.stats dt {
  font-size: 28px;
  font-weight: 800;
  line-height: 1;
}

.stats dd {
  margin: 8px 0 0;
  font-size: 14px;
  color: var(--muted);
}

.hero-photo {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: flex-end;
  aspect-ratio: 4 / 5;
  max-width: 440px;
  justify-self: end;
  width: 100%;
}

.photo-bg {
  position: absolute;
  inset: 12% 0 0;
  border-radius: 28px;
  background:
    radial-gradient(circle at 30% 20%, rgba(255, 255, 255, .35), transparent 50%),
    var(--primary);
}

.portrait {
  position: relative;
  width: 92%;
  display: block;
  border-radius: 0 0 28px 28px;
}

@media (max-width: 900px) {
  .hero {
    grid-template-columns: 1fr;
    min-height: auto;
    padding-top: calc(var(--header-height) + 32px);
  }

  .hero-photo {
    justify-self: center;
    max-width: 340px;
    grid-row: 1;
  }
}

@media (max-width: 560px) {
  .stats { grid-template-columns: 1fr; gap: 16px; }
}
</style>
