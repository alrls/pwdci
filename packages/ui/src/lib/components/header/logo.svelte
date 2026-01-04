<div class="logo">
  <span class="logo__icon" aria-label="Pwdci logo" title="Pwdci">💫</span>
  <span class="logo__text">PwdCi </span>
</div>

<style>
  .logo {
    display: flex;
    align-items: center;
    gap: .25rem;
    cursor: pointer;
  }

  .logo__icon {
    font-size: 1.5rem;
    z-index: 10;
    user-select: none;
    transform: scaleX(1) scaleY(1);
    transform-origin: top left;
    transition: transform 0.35s ease;
  }

  .logo__text {
    font-size: 1.2rem;
    font-weight: 600;
    color: var(--input-text);
  }

  .logo:hover {
    color: var(--button-text);
    transition: transform 0.35s ease;
  }
</style>
