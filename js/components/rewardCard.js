/* © 2026 Christine Joy Portuguez. All rights reserved. Star Class – ESL Reward Board & Flashcard Classroom. */
/* Reward Card: one big clickable reward tile in the sidebar. Also provides reward colours. */
(function (RB) {
  'use strict';

  const U = RB.util;

  const PALETTE = [
    { bg: 'linear-gradient(160deg,#FFF6C2 0%,#FFD84D 100%)', edge: '#E3A900' },
    { bg: 'linear-gradient(160deg,#FFE0EE 0%,#FF93C4 100%)', edge: '#DB4F8E' },
    { bg: 'linear-gradient(160deg,#DDF2FF 0%,#82CCFF 100%)', edge: '#3A8FD8' },
    { bg: 'linear-gradient(160deg,#EFE4FF 0%,#B99BFF 100%)', edge: '#7A55DA' },
    { bg: 'linear-gradient(160deg,#E0FBE9 0%,#82E3A6 100%)', edge: '#37A863' },
    { bg: 'linear-gradient(160deg,#FFEBD3 0%,#FFB766 100%)', edge: '#DB7A1C' },
    { bg: 'linear-gradient(160deg,#D8FBF8 0%,#72DDD5 100%)', edge: '#2CA39B' },
    { bg: 'linear-gradient(160deg,#FFE3E1 0%,#FF8F85 100%)', edge: '#D5514B' }
  ];

  /** Stable colour for a reward based on its position in the full list. */
  function colorFor(id) {
    const i = RB.store.allRewards(true).findIndex((r) => r.id === id);
    return PALETTE[(i < 0 ? 0 : i) % PALETTE.length];
  }

  function rewardCard(reward) {
    const c = colorFor(reward.id);
    const name = U.escapeHtml(reward.name);
    const remove = reward.custom
      ? '<button type="button" class="card-remove" data-remove="' + U.escapeHtml(reward.id) + '" title="Remove ' + name + '" aria-label="Remove custom reward ' + name + '">' + RB.icon('x') + '</button>'
      : '';
    return (
      '<div class="card-wrap">' +
        '<button type="button" class="reward-card" data-reward="' + U.escapeHtml(reward.id) + '" style="--card-bg:' + c.bg + ';--card-edge:' + c.edge + '" aria-label="Give ' + name + '">' +
          '<span class="card-visual">' + U.rewardVisual(reward) + '</span>' +
          '<span class="card-name">' + name + '</span>' +
          (reward.custom ? '<span class="card-tag">custom</span>' : '') +
        '</button>' +
        remove +
      '</div>'
    );
  }

  RB.rewardCard = rewardCard;
  RB.rewardColor = colorFor;
})(window.RB);
