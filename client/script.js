const API = '/api/matches';
const grid = document.querySelector('#matches-grid');
const message = document.querySelector('#message');
const count = document.querySelector('#match-count');
let matches = [];

function showMessage(text, isError = false) {
  message.textContent = text;
  message.style.color = isError ? '#ff9eae' : '';
}

function renderMatches() {
  const query = document.querySelector('#search').value.trim().toLowerCase();
  const game = document.querySelector('#game-filter').value;
  const visible = matches.filter(match =>
    (!game || match.game === game) &&
    (`${match.title} ${match.game}`.toLowerCase().includes(query))
  );
  count.textContent = `${visible.length} ${visible.length === 1 ? 'match' : 'matches'}`;
  if (!visible.length) {
    grid.innerHTML = '<div class="empty">No matches found. Create the first lobby!</div>';
    return;
  }
  grid.innerHTML = visible.map(match => `
    <article class="match-card">
      <div class="card-top"><span class="game-pill">${escapeHtml(match.game)}</span><span class="skill">${escapeHtml(match.skillLevel || 'Any')}</span></div>
      <h3>${escapeHtml(match.title)}</h3>
      <div class="match-meta">Players needed: ${Number(match.playersNeeded)}<br>Match ID: #${Number(match.id)}</div>
      <div class="card-actions"><span class="contact">${escapeHtml(match.contact)}</span><button class="delete-btn" data-delete="${Number(match.id)}">Delete</button></div>
    </article>`).join('');
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}

async function loadMatches() {
  showMessage('');
  try {
    const response = await fetch(API);
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Could not load matches.');
    matches = Array.isArray(data) ? data : data.matches;
    if (!Array.isArray(matches)) throw new Error('Unexpected API response. Expected an array of matches.');
    renderMatches();
  } catch (error) {
    matches = [];
    renderMatches();
    showMessage(`${error.message} Make sure the Express server is running.`, true);
  }
}

document.querySelector('#match-form').addEventListener('submit', async event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const payload = Object.fromEntries(form.entries());
  payload.playersNeeded = Number(payload.playersNeeded);
  try {
    const response = await fetch(API, {
      method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(payload)
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.message || `Request failed (${response.status})`);
    event.currentTarget.reset();
    showMessage('Match published successfully.');
    await loadMatches();
  } catch (error) { showMessage(error.message, true); }
});

grid.addEventListener('click', async event => {
  const button = event.target.closest('[data-delete]');
  if (!button) return;
  if (!confirm('Delete this match?')) return;
  try {
    const response = await fetch(`${API}/${button.dataset.delete}`, {method:'DELETE'});
    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      throw new Error(data.message || `Request failed (${response.status})`);
    }
    showMessage('Match deleted.');
    await loadMatches();
  } catch (error) { showMessage(error.message, true); }
});

document.querySelector('#search').addEventListener('input', renderMatches);
document.querySelector('#game-filter').addEventListener('change', renderMatches);
document.querySelector('#refresh-btn').addEventListener('click', loadMatches);
loadMatches();
