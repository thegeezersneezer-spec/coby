import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "motion/react";
import {
  MapPin,
  Droplet,
  ExternalLink,
  Loader2,
  ArrowLeft,
  Landmark,
  Church,
  Moon,
} from "lucide-react";
import { Donate } from "@/components/tideless/Donate";
import { Petition } from "@/components/tideless/Petition";

export const Route = createFileRoute("/utility")({
  head: () => ({
    meta: [
      { title: "Utility — Free water, petitions & donations" },
      {
        name: "description",
        content:
          "Find the nearest free drinking water — public fountains, refill points, and places of worship (temples, mosques, churches) that offer free water — then sign petitions and donate to orgs fighting for SDG 6 and SDG 14.",
      },
      { property: "og:title", content: "Utility — Tideless Hollow" },
      {
        property: "og:description",
        content:
          "Find free drinking water near you, sign petitions, and donate — one utility page for real action.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Utility — Tideless Hollow" },
      {
        name: "twitter:description",
        content: "Find free water near you, sign petitions, and donate.",
      },
    ],
  }),
  component: UtilityPage,
});

type Source = {
  id: number;
  lat: number;
  lon: number;
  name?: string;
  tags: Record<string, string>;
  distance: number;
  kind: "water" | "temple" | "mosque" | "church" | "worship";
};

function haversine(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

const OVERPASS_ENDPOINTS = [
  "https://overpass-api.de/api/interpreter",
  "https://overpass.kumi.systems/api/interpreter",
  "https://overpass.openstreetmap.ru/api/interpreter",
];

async function overpassFetch(query: string): Promise<Response> {
  let lastErr: unknown = null;
  for (const url of OVERPASS_ENDPOINTS) {
    try {
      const res = await fetch(url, {
        method: "POST",
        body: "data=" + encodeURIComponent(query),
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      });
      if (res.ok) return res;
      lastErr = new Error(`${url} → HTTP ${res.status}`);
    } catch (e) {
      lastErr = e;
    }
  }
  throw new Error(
    "Could not reach any OpenStreetMap Overpass server. Try again in a minute — the public API is sometimes rate-limited.",
  );
}

function classify(tags: Record<string, string>): Source["kind"] {
  if (tags["amenity"] === "place_of_worship") {
    const r = (tags["religion"] || "").toLowerCase();
    if (r === "hindu" || r === "buddhist" || r === "sikh" || r === "jain") return "temple";
    if (r === "muslim") return "mosque";
    if (r === "christian") return "church";
    return "worship";
  }
  return "water";
}

async function fetchNearby(lat: number, lon: number): Promise<Source[]> {
  const radius = 5000;
  const query = `
    [out:json][timeout:25];
    (
      node["amenity"="drinking_water"](around:${radius},${lat},${lon});
      node["drinking_water"="yes"](around:${radius},${lat},${lon});
      node["amenity"="water_point"](around:${radius},${lat},${lon});
      node["amenity"="fountain"]["drinking_water"="yes"](around:${radius},${lat},${lon});
      node["amenity"="place_of_worship"](around:${radius},${lat},${lon});
      way["amenity"="place_of_worship"](around:${radius},${lat},${lon});
    );
    out center 80;
  `;
  const res = await overpassFetch(query);
  const data = (await res.json()) as {
    elements: {
      id: number;
      lat?: number;
      lon?: number;
      center?: { lat: number; lon: number };
      tags?: Record<string, string>;
    }[];
  };
  const results: Source[] = [];
  for (const e of data.elements) {
    const la = e.lat ?? e.center?.lat;
    const lo = e.lon ?? e.center?.lon;
    if (la == null || lo == null) continue;
    const tags = e.tags ?? {};
    results.push({
      id: e.id,
      lat: la,
      lon: lo,
      name: tags.name,
      tags,
      distance: haversine(lat, lon, la, lo),
      kind: classify(tags),
    });
  }
  return results.sort((a, b) => a.distance - b.distance);
}

function UtilityPage() {
  const [status, setStatus] = useState<"idle" | "locating" | "loading" | "ready" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [origin, setOrigin] = useState<{ lat: number; lon: number } | null>(null);
  const [manual, setManual] = useState("");
  const [results, setResults] = useState<Source[]>([]);
  const [filter, setFilter] = useState<"all" | "water" | "worship">("all");

  const useCoords = async (lat: number, lon: number) => {
    setOrigin({ lat, lon });
    setStatus("loading");
    setError(null);
    try {
      const list = await fetchNearby(lat, lon);
      setResults(list);
      setStatus("ready");
    } catch (e) {
      setError((e as Error).message);
      setStatus("error");
    }
  };

  const detect = () => {
    if (!("geolocation" in navigator)) {
      setError("Geolocation is not supported in this browser.");
      setStatus("error");
      return;
    }
    setStatus("locating");
    setError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => useCoords(pos.coords.latitude, pos.coords.longitude),
      (err) => {
        setError(err.message);
        setStatus("error");
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 },
    );
  };

  const parseManual = () => {
    const raw = manual.trim();
    let m = raw.match(/(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)/);
    if (!m) {
      const at = raw.match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/);
      if (at) m = at;
    }
    if (!m) {
      setError("Paste coordinates like '48.8584, 2.2945' or a Google Maps link.");
      setStatus("error");
      return;
    }
    useCoords(parseFloat(m[1]), parseFloat(m[2]));
  };

  const filtered = results.filter((r) =>
    filter === "all" ? true : filter === "water" ? r.kind === "water" : r.kind !== "water",
  );

  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      <nav className="flex items-center justify-between px-6 py-5">
        <Link
          to="/"
          className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-[10px] uppercase tracking-[0.25em] text-white/80 transition hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to the story
        </Link>
        <span className="hidden text-[10px] uppercase tracking-[0.3em] text-white/40 md:block">
          Tideless Hollow · Utility
        </span>
      </nav>

      <main className="mx-auto max-w-5xl px-6 pb-10 pt-8">
        <p className="text-xs uppercase tracking-[0.4em] text-white/40">Utility</p>
        <h1 className="mt-4 text-4xl font-light tracking-tight text-white md:text-6xl">
          Find <span className="italic text-primary">free water</span> near you
        </h1>
        <p className="mt-4 max-w-xl text-sm text-white/60 md:text-base">
          Public fountains, refill points, and places of worship — temples, mosques and churches
          which almost always offer free drinking water to visitors — mapped by the OpenStreetMap
          community within 5 km of you.
        </p>

        <div className="glass-strong mt-10 rounded-3xl p-6 md:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center">
            <button
              type="button"
              onClick={detect}
              disabled={status === "locating" || status === "loading"}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90 disabled:opacity-60"
            >
              {status === "locating" || status === "loading" ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <MapPin className="h-4 w-4" />
              )}
              {status === "locating"
                ? "Getting your location…"
                : status === "loading"
                  ? "Finding water…"
                  : "Use my location"}
            </button>
            <div className="text-xs uppercase tracking-[0.3em] text-white/40">or</div>
            <div className="flex flex-1 items-center gap-2">
              <input
                value={manual}
                onChange={(e) => setManual(e.target.value)}
                placeholder="Paste coordinates or a Google Maps link"
                className="flex-1 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-primary/60 focus:outline-none"
              />
              <button
                type="button"
                onClick={parseManual}
                className="rounded-full border border-white/15 px-4 py-3 text-sm text-white/80 transition hover:bg-white/5"
              >
                Search
              </button>
            </div>
          </div>

          {origin && (
            <p className="mt-4 text-[11px] uppercase tracking-[0.25em] text-white/40">
              Origin: {origin.lat.toFixed(4)}, {origin.lon.toFixed(4)}
            </p>
          )}
          {error && (
            <p className="mt-4 rounded-xl bg-destructive/15 px-4 py-3 text-sm text-destructive">
              {error}
            </p>
          )}
        </div>

        {status === "ready" && (
          <section className="mt-12">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h2 className="text-xl font-light text-white md:text-2xl">
                {filtered.length} spot{filtered.length === 1 ? "" : "s"} nearby
              </h2>
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.25em]">
                {(["all", "water", "worship"] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`rounded-full px-3 py-1.5 transition ${
                      filter === f
                        ? "bg-primary text-primary-foreground"
                        : "border border-white/15 text-white/60 hover:bg-white/5"
                    }`}
                  >
                    {f === "all" ? "All" : f === "water" ? "Fountains" : "Worship"}
                  </button>
                ))}
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="glass mt-6 rounded-2xl p-8 text-center text-sm text-white/60">
                Nothing mapped within 5 km for that filter. Try a nearby city centre — or add one
                yourself on{" "}
                <a
                  href="https://www.openstreetmap.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline-offset-4 hover:underline"
                >
                  OpenStreetMap
                </a>
                .
              </div>
            ) : (
              <ul className="mt-6 grid gap-3 md:grid-cols-2">
                {filtered.map((r, i) => {
                  const mapsUrl = origin
                    ? `https://www.google.com/maps/dir/?api=1&origin=${origin.lat},${origin.lon}&destination=${r.lat},${r.lon}&travelmode=walking`
                    : `https://www.openstreetmap.org/?mlat=${r.lat}&mlon=${r.lon}#map=19/${r.lat}/${r.lon}`;
                  const { Icon, accent, label } = kindStyle(r);
                  return (
                    <motion.li
                      key={`${r.kind}-${r.id}`}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: i * 0.02 }}
                      className="glass flex items-center gap-4 rounded-2xl p-4"
                    >
                      <div
                        className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl"
                        style={{ backgroundColor: `${accent}22`, color: accent }}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-white">
                          {r.name ?? label}
                        </p>
                        <p className="text-[11px] uppercase tracking-[0.2em] text-white/40">
                          {label} ·{" "}
                          {r.distance < 1
                            ? `${Math.round(r.distance * 1000)} m away`
                            : `${r.distance.toFixed(2)} km away`}
                        </p>
                      </div>
                      <a
                        href={mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] text-white/80 transition hover:bg-white/5"
                      >
                        Route <ExternalLink className="h-3 w-3" />
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
            )}
          </section>
        )}

        <p className="mt-16 text-center text-[10px] uppercase tracking-[0.3em] text-white/30">
          Data © OpenStreetMap contributors · Overpass API
        </p>
      </main>

      <Petition />
      <Donate />

      <footer className="border-t border-white/5 px-6 py-10 text-center text-[11px] uppercase tracking-[0.3em] text-white/35">
        Coby is fiction. The drought isn't. — Tideless Hollow
      </footer>
    </div>
  );
}

function kindStyle(r: Source) {
  switch (r.kind) {
    case "temple":
      return { Icon: Landmark, accent: "oklch(0.75 0.14 60)", label: "Temple · free water" };
    case "mosque":
      return { Icon: Moon, accent: "oklch(0.7 0.14 150)", label: "Mosque · free water" };
    case "church":
      return { Icon: Church, accent: "oklch(0.72 0.1 300)", label: "Church · free water" };
    case "worship":
      return { Icon: Landmark, accent: "oklch(0.7 0.08 260)", label: "Place of worship" };
    default: {
      const t = r.tags;
      const label =
        t["amenity"] === "water_point"
          ? "Water refill point"
          : t["amenity"] === "fountain"
            ? "Drinking fountain"
            : "Public drinking water";
      return { Icon: Droplet, accent: "oklch(0.78 0.14 210)", label };
    }
  }
}
