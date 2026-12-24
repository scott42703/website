export interface Track {
  id: string;
  title: string;
  artist: string;
  /** Role credit line, shown on the track detail. */
  credit: string;
  year: string | null;
  /** A file under /public/music, for tracks hosted on this site. */
  src: string | null;
  /**
   * A SoundCloud player URL. Tracks that are not hosted here play through the
   * official embed instead, so the record stays on the owner's account and
   * their play count.
   */
  embedUrl: string | null;
  /** Link back to the track's own page, so credit leads somewhere. */
  sourceUrl: string | null;
  /** Seconds. Only meaningful for hosted files. */
  duration: number | null;
  /** Two colours for the generated cover art. */
  art: [string, string];
  collectionId: string;
  /**
   * Set when several tracks share one continuous file. Seconds into `src`
   * where this track begins and ends. The player moves from one to the next
   * without touching the audio, which is what makes the joins seamless.
   */
  segment?: { start: number; end: number };
}

export interface Collection {
  id: string;
  name: string;
  description: string;
}

export const musicCollections: Collection[] = [
  {
    id: "produced",
    name: "Produced by Scott",
    description: "Beats and instrumentals written and produced in FL Studio.",
  },
  {
    id: "friends",
    name: "Friends & Collaborators",
    description:
      "Records by people I work with. Each one plays from the artist's own SoundCloud.",
  },
];

export const tracks: Track[] = [
  {
    id: "lights",
    title: "Lights",
    artist: "Scott Alessio",
    credit: "Written and produced by Scott Alessio",
    year: "2026",
    src: "/music/lights.mp3",
    embedUrl: null,
    sourceUrl: null,
    duration: 195,
    art: ["#5b6cff", "#12d1c4"],
    collectionId: "produced",
  },
  {
    id: "two-sides",
    title: "Two Sides",
    artist: "Scott Alessio",
    credit: "Written and produced by Scott Alessio",
    year: "2026",
    src: "/music/two-sides.mp3",
    embedUrl: null,
    sourceUrl: null,
    duration: 156,
    art: ["#ff7847", "#c4318f"],
    collectionId: "produced",
  },
  {
    id: "wave",
    title: "Wave",
    artist: "Scott Alessio",
    credit: "Written and produced by Scott Alessio",
    year: "2025",
    src: "/music/wave.mp3",
    embedUrl: null,
    sourceUrl: null,
    duration: 128,
    art: ["#7b4bff", "#ff5c8a"],
    collectionId: "produced",
  },
  {
    id: "ambient",
    title: "Ambient",
    artist: "Scott Alessio",
    credit: "Written and produced by Scott Alessio",
    year: "2025",
    src: "/music/ambient.mp3",
    embedUrl: null,
    sourceUrl: null,
    duration: 206,
    art: ["#1f6feb", "#8957e5"],
    collectionId: "produced",
  },
  {
    id: "come-on",
    title: "COME ON",
    artist: "imnotvrycreative",
    credit: "imnotvrycreative. Produced by Wolfgang Pander.",
    year: null,
    src: null,
    embedUrl:
      "https://w.soundcloud.com/player/?url=https%3A%2F%2Fapi.soundcloud.com%2Ftracks%2F2326629470",
    sourceUrl: "https://soundcloud.com/imnotvrycreative/come-on",
    duration: null,
    art: ["#ff7a3d", "#ff2d6f"],
    collectionId: "friends",
  },
  {
    id: "i-know-you",
    title: "i know you",
    artist: "endri",
    credit: "endri, featuring shayan.",
    year: null,
    src: null,
    embedUrl:
      "https://w.soundcloud.com/player/?url=https%3A%2F%2Fapi.soundcloud.com%2Ftracks%2F2208385400",
    sourceUrl: "https://soundcloud.com/endrisdeath/i-know-you",
    duration: null,
    art: ["#2f6f6f", "#7bd6a8"],
    collectionId: "friends",
  },
];

/**
 * The unmarked album. Kept out of `tracks` on purpose, so it never shows up in
 * All Music, the normal play queue, or the text version of the site.
 *
 * The tracks are numbered, not named, and that is deliberate.
 *
 * All three live in one file. The cue points are the exact sample
 * counts of the source renders at 44.1 kHz, so a boundary here is the
 * boundary in the audio.
 */
export const HIDDEN_ALBUM_ID = "unmarked";
export const hiddenAlbumName = "?";

const FIRST_END = 10965700 / 44100;
const SECOND_END = (10965700 + 8962003) / 44100;
const THIRD_END = 31287598 / 44100;

function hiddenTrack(
  id: string,
  title: string,
  start: number,
  end: number,
): Track {
  return {
    id,
    title,
    artist: hiddenAlbumName,
    credit: "Written and produced by Scott Alessio",
    year: "2026",
    src: "/music/unmarked.mp3",
    embedUrl: null,
    sourceUrl: null,
    duration: end - start,
    art: ["#050304", "#8f1d2e"],
    collectionId: HIDDEN_ALBUM_ID,
    segment: { start, end },
  };
}

export const hiddenTracks: Track[] = [
  hiddenTrack("unmarked-1", "I", 0, FIRST_END),
  hiddenTrack("unmarked-2", "II", FIRST_END, SECOND_END),
  hiddenTrack("unmarked-3", "III", SECOND_END, THIRD_END),
];

export function tracksInCollection(collectionId: string): Track[] {
  return tracks.filter((t) => t.collectionId === collectionId);
}

/** Only locally hosted tracks take part in the play queue. */
export const playableTracks = tracks.filter((t) => t.src);

/** What next and previous step through. The unmarked album is its own queue. */
export function queueFor(track: Track | null): Track[] {
  return track?.collectionId === HIDDEN_ALBUM_ID ? hiddenTracks : playableTracks;
}

export function formatDuration(seconds: number | null): string {
  if (seconds == null || !Number.isFinite(seconds)) return "";
  const total = Math.max(0, Math.round(seconds));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}
