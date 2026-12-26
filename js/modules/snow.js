/**
 * Setup falling snow effect over the hero section
 */
export function setupSnow() {
  const hero = document.getElementById('hero');
  if (!hero) return;

  const flakesContainer = document.createElement('div');
  flakesContainer.className = 'snow-container';
  flakesContainer.setAttribute('aria-hidden', 'true');

  const FLAKE_COUNT = 60;
  for (let i = 0; i < FLAKE_COUNT; i++) {
    const flake = document.createElement('div');
    flake.className = 'snowflake';

    const size = 3 + Math.random() * 7;
    flake.style.width = `${size}px`;
    flake.style.height = `${size}px`;
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.opacity = (0.4 + Math.random() * 0.6).toFixed(2);

    const duration = 6 + Math.random() * 10;
    const delay = -Math.random() * duration;
    const drift = (Math.random() * 2 - 1) * 120;
    const swayDuration = 2 + Math.random() * 3;

    flake.style.animationDuration = `${duration}s, ${swayDuration}s`;
    flake.style.animationDelay = `${delay}s, ${delay}s`;
    flake.style.setProperty('--snow-drift', `${drift}px`);

    flakesContainer.appendChild(flake);
  }

  hero.prepend(flakesContainer);
}
