/* © 2026 Christine Joy Portuguez. All rights reserved. Star Class – ESL Reward Board & Flashcard Classroom. */
/* Reward Sidebar: "Choose a reward" grid plus Clear All / Add Custom Reward. */
(function (RB) {
  'use strict';

  let grid;
  let signature = '';

  function init() {
    grid = document.getElementById('rewardGrid');

    grid.addEventListener('click', (e) => {
      const removeBtn = e.target.closest('[data-remove]');
      if (removeBtn) {
        RB.app.removeCustomReward(removeBtn.dataset.remove);
        return;
      }
      const card = e.target.closest('[data-reward]');
      if (!card) return;
      card.classList.remove('pressed');
      void card.offsetWidth; // restart the press animation on rapid clicks
      card.classList.add('pressed');
      RB.app.giveReward(card.dataset.reward);
    });

    grid.addEventListener('animationend', (e) => {
      if (e.animationName === 'cardPress') e.target.classList.remove('pressed');
    });
  }

  /** Re-render only when the list of rewards actually changes (keeps animations smooth). */
  function render() {
    const rewards = RB.store.allRewards();
    const sig = rewards.map((r) => r.id + '|' + r.name + '|' + r.emoji + '|' + (r.image ? r.image.length : 0)).join(',');
    if (sig === signature) return;
    signature = sig;
    grid.innerHTML = rewards.map(RB.rewardCard).join('');
  }

  RB.sidebar = { init, render };
})(window.RB);
