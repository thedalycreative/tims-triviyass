import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

export const supabase = createClient(
  "https://cwkmscuoyeevzwjrhsmc.supabase.co",
  "sb_publishable_9WoVOws6xeVZaaVJqb_gAw_TeXxphMj"
);

// The party flow uses the publishable key plus narrow table policies; no player login is required.
export const ensureConnection = () => Promise.resolve();
export const id = prefix => `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

const activityRows = async activity => {
  const { data, error } = await supabase.from("activity_items").select("item_id,payload").eq("activity", activity);
  if (error) throw error;
  return Object.fromEntries((data || []).map(row => [row.item_id, row.payload]));
};

// Every live view on this page, so a change made here (or a wake-up) can refresh them at once.
const refreshers = new Map(); // activity name -> Set of refresh functions
const poke = activity => refreshers.get(activity)?.forEach(fn => fn());
const pokeAll = () => refreshers.forEach(set => set.forEach(fn => fn()));
if (typeof document !== "undefined") {
  // Realtime events can be missed while a phone sleeps or the Wi-Fi drops, so re-read on wake-up.
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") pokeAll(); });
  window.addEventListener("online", pokeAll);
}

// Re-reads data and passes it on, ignoring answers that arrive after a newer one, and repeats.
function freshReader(read, callback) {
  let asked = 0;
  let shown = 0;
  let last = "";
  return async () => {
    const mine = ++asked;
    let value;
    try { value = await read(); } catch { return; }
    if (mine < shown) return;
    shown = mine;
    const text = JSON.stringify(value);
    if (text === last) return;
    last = text;
    callback(value);
  };
}

export const listen = async (activity, callback) => {
  await ensureConnection();
  const first = await activityRows(activity);
  const refresh = freshReader(() => activityRows(activity), callback);
  callback(first);
  const set = refreshers.get(activity) || new Set();
  set.add(refresh);
  refreshers.set(activity, set);
  const channel = supabase.channel(`activity-${activity}-${Math.random()}`)
    .on("postgres_changes", { event: "*", schema: "public", table: "activity_items", filter: `activity=eq.${activity}` }, refresh)
    // Supabase can't filter DELETE events, so listen to all deletes and keep the ones for this activity.
    .on("postgres_changes", { event: "DELETE", schema: "public", table: "activity_items" }, payload => {
      if (!payload?.old?.activity || payload.old.activity === activity) refresh();
    })
    .subscribe(status => { if (status === "SUBSCRIBED") refresh(); });
  return { unsubscribe() { set.delete(refresh); channel.unsubscribe(); } };
};

export const write = async (path, value) => {
  await ensureConnection();
  const [activity, itemId] = String(path).split("/");
  const { error } = await supabase.from("activity_items").upsert({ activity, item_id: itemId || "root", payload: value });
  if (error) throw error;
  poke(activity);
};

// 4 letters, skipping ones that look alike (0/O, 1/I/L) so codes are easy to read out in the car.
const CODE_CHARS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
export const makeCode = () => Array.from({ length: 4 }, () => CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]).join('');

export const createSession = async (game, code) => {
  await ensureConnection();
  const { error } = await supabase.from("game_sessions").insert({ code, game, status: "lobby" });
  if (error) throw error;
  return code;
};

export const listenSession = async (code, callback) => {
  await ensureConnection();
  const read = async () => {
    const [{ data: session, error: sessionError }, { data: players, error: playersError }] = await Promise.all([
      supabase.from("game_sessions").select("*").eq("code", code).maybeSingle(),
      supabase.from("game_players").select("*").eq("session_code", code).order("joined_at")
    ]);
    if (sessionError || playersError) throw sessionError || playersError;
    return { ...(session || {}), players: Object.fromEntries((players || []).map(player => [player.id, player])) };
  };
  const first = await read();
  const refresh = freshReader(read, callback);
  callback(first);
  const key = `session:${code}`;
  const set = refreshers.get(key) || new Set();
  set.add(refresh);
  refreshers.set(key, set);
  const channel = supabase.channel(`session-${code}-${Math.random()}`)
    .on("postgres_changes", { event: "*", schema: "public", table: "game_sessions", filter: `code=eq.${code}` }, refresh)
    .on("postgres_changes", { event: "*", schema: "public", table: "game_players", filter: `session_code=eq.${code}` }, refresh)
    .subscribe(status => { if (status === "SUBSCRIBED") refresh(); });
  return { unsubscribe() { set.delete(refresh); channel.unsubscribe(); } };
};

export const joinSession = async (code, player) => {
  await ensureConnection();
  const { error } = await supabase.from("game_players").upsert({ id: player.id, session_code: code, name: player.name, picks: 0 });
  if (error) throw error;
  poke(`session:${code}`);
};
