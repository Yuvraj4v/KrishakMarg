export async function getStates() {
  const r = await fetch("https://india-api.mubeen.me/state");
  return r.json();
}

export async function getDistricts(state: string) {
  const r = await fetch(`https://india-api.mubeen.me/state/${state}`);
  return r.json();
}

export async function getVillages(state: string, district: string) {
  const r = await fetch(
    `https://india-api.mubeen.me/state/${state}/district/${district}`
  );
  return r.json();
}
