let matches = [
  {
    id: 1,
    title: "CS2 Premier Grind",
    game: "CS2",
    playersNeeded: 2,
    skillLevel: "Advanced",
    contact: "player123#0001"
  },
  {
    id: 2,
    title: "Valorant Ranked",
    game: "Valorant",
    playersNeeded: 1,
    skillLevel: "Intermediate",
    contact: "valorant-player"
  },
  {
    id: 3,
    title: "Dota 2 Party",
    game: "Dota 2",
    playersNeeded: 3,
    skillLevel: "Any",
    contact: "dota-player"
  }
];

let nextId = 4;

export function getAllMatches() {
  return matches.map(match => ({ ...match }));
}

export function getMatchById(id) {
  const match = matches.find(m => m.id === Number(id));
  return match ? { ...match } : null;
}

export function createMatch(data) {
  const newMatch = {
    id: nextId++,
    title: data.title,
    game: data.game,
    playersNeeded: Number(data.playersNeeded),
    skillLevel: data.skillLevel || "Any",
    contact: data.contact
  };

  matches.push(newMatch);
  return { ...newMatch };
}

export function updateMatch(id, data) {
  const index = matches.findIndex(m => m.id === Number(id));

  if (index === -1) return null;

  matches[index] = {
    ...matches[index],
    title: data.title,
    game: data.game,
    playersNeeded: Number(data.playersNeeded),
    skillLevel: data.skillLevel || "Any",
    contact: data.contact
  };

  return { ...matches[index] };
}

export function deleteMatch(id) {
  const index = matches.findIndex(m => m.id === Number(id));

  if (index === -1) return false;

  matches.splice(index, 1);
  return true;
}