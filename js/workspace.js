/* Workspace progress is intentionally stored only in this browser. */
(function () {
  const boxes = Array.from(document.querySelectorAll('[data-mission]'));
  const count = document.getElementById('progress-count');
  const fill = document.getElementById('progress-fill');
  const message = document.getElementById('progress-message');
  const key = 'ae-workspace-missions-v1';
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch (_) { saved = {}; }
  boxes.forEach(function (box) { box.checked = saved[box.dataset.mission] === true; });
  function update() {
    const completed = boxes.filter(function (box) { return box.checked; }).length;
    count.textContent = completed + ' / ' + boxes.length + ' COMPLETE';
    fill.style.width = (completed / boxes.length * 100) + '%';
    message.textContent = completed === boxes.length ? 'Your foundation is in place. Keep building on what you have learned.' : completed ? 'Nice work. Keep going at your own pace.' : 'Start wherever you are. Every small step counts.';
    boxes.forEach(function (box) { box.closest('.mission-card').classList.toggle('is-complete', box.checked); });
  }
  boxes.forEach(function (box) {
    box.addEventListener('change', function () {
      saved[box.dataset.mission] = box.checked;
      let persisted = true;
      try { localStorage.setItem(key, JSON.stringify(saved)); } catch (_) { persisted = false; }
      update();
      if (!persisted) message.textContent = 'Progress could not be saved on this device.';
    });
  });
  update();
}());
