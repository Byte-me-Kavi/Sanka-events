// All page copy and event data lives here so it can be edited without touching components.
// Items marked VERIFY were gathered from public listings and should be checked before launch.

export const contact = {
  phone: "+94 70 282 5777",
  whatsapp: "94702825777",
  email: "bsanka27@gmail.com",
  facebookUrl: "https://www.facebook.com/", // VERIFY: replace with the SANKA / Snehaye Nagaraya page
};

export type Photo = { src: string; alt: string; caption: string; w: number; h: number; pos?: string };

export type Edition = {
  id: string;
  number: string;
  title: string;
  subtitle?: string;
  date: string;
  city: "Kandy" | "Colombo";
  venue: string;
  lineup: string[];
  image?: string;
  imageAlt?: string;
  /** "contain" shows a non-portrait poster whole, over a blurred copy of itself */
  imageFit?: "cover" | "contain";
  note: string;
  story: string;
  photos?: Photo[];
};

const pad = (n: number) => String(n).padStart(2, "0");

// Photos from one night. Files live in /images/nights/<night>/NN.jpg.
// Nights 2.0 to 6.0 only have small (206px) copies so far: drop full-size files in with the same names
// and update w/h here to sharpen them everywhere.
function shots(night: string, venue: string, files: (number | [number, number, number])[]): Photo[] {
  return files.map((f, i) => {
    const [n, w, h] = typeof f === "number" ? [f, 206, 206] : f;
    return {
      src: `/images/nights/${night}/${pad(n)}.jpg`,
      alt: `Snehaye Nagaraya ${night}.0 at ${venue}, photo ${i + 1}`,
      caption: `Snehaye Nagaraya ${night}.0, ${venue}`,
      w,
      h,
    };
  });
}
const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

const crowd = (n: number, alt: string): Photo => ({
  src: `/images/crowd-${n}.jpg`,
  alt,
  caption: "Snehaye Nagaraya 1.0, Dharmaraja College, Kandy",
  w: 1280,
  h: 853,
});
const wide = (n: number): [number, number, number] => [n, 1600, 1066];
const tall = (n: number): [number, number, number] => [n, 1066, 1600];
const kandy1 = "Dharmaraja College, Kandy";

export const nightOnePhotos: Photo[] = [
  crowd(1, "Phone lights across the Dharmaraja College hall during a ballad"),
  ...shots("1", kandy1, [wide(2)]),
  crowd(4, "The Kandy crowd singing along with phone lights raised"),
  ...shots("1", kandy1, [wide(3), tall(6)]),
  crowd(3, "A full house at the Dharmaraja College Auditorium"),
  ...shots("1", kandy1, [wide(4), tall(7), tall(8), wide(5), tall(9)]),
  crowd(2, "The front rows at Snehaye Nagaraya 1.0"),
  ...shots("1", kandy1, [tall(10), tall(11), tall(12), tall(13), tall(14), 15]),
];

export const editions: Edition[] = [
  {
    id: "1",
    number: "1.0",
    title: "Snehaye Nagaraya",
    date: "21 March 2025",
    city: "Kandy",
    venue: "Dharmaraja College Auditorium",
    lineup: ["Amarasiri Peiris", "Kasun Kalhara", "Suneera Sumanga", "Mihiran", "Gangadara", "Siyumini"],
    image: "/images/nights/1/01.jpg",
    imageAlt: "Snehaye Nagaraya 1.0 poster marked officially sold out",
    note: "Where it started: a sold-out Kandy night at Dharmaraja College.",
    story:
      "Snehaye Nagaraya began in Kandy. Amarasiri Peiris and Kasun Kalhara shared the Dharmaraja College stage with a new generation of romantic voices: Suneera Sumanga, Mihiran, Gangadara and Siyumini.",
    photos: nightOnePhotos,
  },
  {
    id: "2",
    number: "2.0",
    title: "Snehaye Nagaraya",
    subtitle: "Legend Edition",
    date: "13 December 2025",
    city: "Colombo",
    venue: "Musaeus College Auditorium",
    lineup: ["Amarasiri Peiris", "Kasun Kalhara", "Sunil Edirisinghe", "Karunarathna Divulgane", "Shashika Nisansala"],
    note: "The first Snehaye Nagaraya in Colombo, and a full house at Musaeus College.",
    story:
      "The series came to Colombo for the first time. Three legends of Sinhala song shared the Musaeus College stage with Kasun Kalhara and Shashika Nisansala, in front of a hall lit up with phone lights.",
    photos: shots("2", "Musaeus College, Colombo", range(3, 12)),
  },
  {
    id: "3",
    number: "3.0",
    title: "Snehaye Nagaraya",
    subtitle: "Legend Edition",
    date: "7 March 2026",
    city: "Colombo",
    venue: "Musaeus College Auditorium",
    lineup: ["Sunil Edirisinghe", "T.M. Jayarathne", "Amarasiri Peiris", "Karunarathna Divulgane", "Suneera Sumanga"],
    image: "/images/poster-3.jpg",
    imageAlt: "Snehaye Nagaraya 3.0 Legend Edition poster",
    note: "Four legends of Sinhala song on one bill, with Suneera Sumanga for the new generation.",
    story:
      "A night built around the legends. Sunil Edirisinghe, T.M. Jayarathne, Amarasiri Peiris and Karunarathna Divulgane on one bill, with Suneera Sumanga carrying the songs to a new generation.",
    photos: shots("3", "Musaeus College, Colombo", range(3, 21)),
  },
  {
    id: "4",
    number: "4.0",
    title: "Snehaye Nagaraya",
    subtitle: "Legend Edition",
    date: "4 July 2026",
    city: "Kandy",
    venue: "NICD Auditorium, Polgolla",
    lineup: [], // VERIFY: add the 4.0 lineup (poster in /images/nights/4/01.jpg)
    note: "Back to Kandy, this time at the NICD Auditorium in Polgolla.",
    story: "Snehaye Nagaraya returned to Kandy for a second night, this time at the NICD Auditorium in Polgolla, and filled the hall again.",
    photos: shots("4", "NICD Auditorium, Kandy", range(2, 17)),
  },
  {
    id: "5",
    number: "5.0",
    title: "Snehaye Nagaraya",
    subtitle: "Legend Edition",
    date: "29 November 2026",
    city: "Colombo",
    venue: "Musaeus College Auditorium",
    lineup: [], // VERIFY: add the 5.0 lineup (posters in /images/nights/5/)
    image: "/images/nights/5/01.jpg",
    imageAlt: "Snehaye Nagaraya 5.0 Legend Edition poster, 29 November, 7.30 pm",
    imageFit: "contain",
    note: "The Legend Edition back at Musaeus College, Colombo.",
    story: "The fifth night took the Legend Edition back to the Musaeus College Auditorium in Colombo, and sold out again.",
    photos: shots("5", "Musaeus College, Colombo", [1, 2]),
  },
  {
    id: "6",
    number: "6.0",
    title: "Snehaye Nagaraya",
    subtitle: "Legend Edition",
    date: "24 October 2026",
    city: "Kandy",
    venue: "NICD Auditorium, Polgolla",
    lineup: ["Sunil Edirisinghe", "Rookantha Gunathilake", "Kasun Kalhara", "Amarasiri Peiris"],
    image: "/images/nights/6/01.jpg",
    imageAlt: "Snehaye Nagaraya 6.0 Legend Edition poster",
    note: "Four voices under one Kandy moon at the NICD Auditorium.",
    story:
      "Sunil Edirisinghe, Rookantha Gunathilake, Kasun Kalhara and Amarasiri Peiris together in Kandy, at the NICD Auditorium in Polgolla. Every seat, from balcony to VVIP, was taken.",
    photos: shots("6", "NICD Auditorium, Kandy", [[1, 1255, 1600], 2]),
  },
];

const numberWords = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
/** "Six", "Seven"... for copy that counts the nights */
export const nightsInWords = (() => {
  const w = numberWords[editions.length] ?? String(editions.length);
  return w[0].toUpperCase() + w.slice(1);
})();

// cut: background-removed portrait, stored as /images/cut/{bw,color}/<cut>.webp (560px)
// with 192px copies in /images/cut/thumb/{bw,color}/ for small faces.
export type Voice = { name: string; known: string; editions: string[]; cut: string };

/** Path to an artist's cut-out portrait. These are pre-sized WebP files, so render them `unoptimized`. */
export const cutout = (cut: string, tone: "bw" | "color" = "bw", size: "full" | "thumb" = "full") =>
  size === "thumb" ? `/images/cut/thumb/${tone}/${cut}.webp` : `/images/cut/${tone}/${cut}.webp`;

export const voices: Voice[] = [
  { name: "Amarasiri Peiris", known: "The voice and violin behind Snehaye Nagarayai", editions: ["1.0", "2.0", "3.0", "6.0"], cut: "amarasiri" },
  { name: "Sunil Edirisinghe", known: "Master of melody", editions: ["2.0", "3.0", "6.0"], cut: "sunil" },
  { name: "Rookantha Gunathilake", known: "Singer and composer", editions: ["6.0"], cut: "rookantha" },
  { name: "T.M. Jayarathne", known: "Vocalist", editions: ["3.0"], cut: "tm-2" },
  { name: "Karunarathna Divulgane", known: "Classical virtuoso", editions: ["2.0", "3.0"], cut: "karunarathna" },
  { name: "Kasun Kalhara", known: "Contemporary icon", editions: ["1.0", "2.0", "6.0"], cut: "kasun" },
  { name: "Shashika Nisansala", known: "Voice of the youth", editions: ["2.0"], cut: "shashika" },
  { name: "Suneera Sumanga", known: "Derana Dream Star winner", editions: ["1.0", "3.0"], cut: "suneera" },
  { name: "Gangadara", known: "Vocalist", editions: ["1.0"], cut: "gangadara" },
  { name: "Mihiran", known: "Vocalist", editions: ["1.0"], cut: "mihiran" },
  { name: "Siyumini", known: "Vocalist", editions: ["1.0"], cut: "siyumini" },
];

export type Service = { id: string; name: string; blurb: string };

export const services: Service[] = [
  { id: "wedding", name: "Wedding management", blurb: "Poruwa to after-party. We plan the day, run the timeline and keep the families relaxed." },
  { id: "event", name: "Event management", blurb: "Concerts, corporate nights, school and private events, planned and run end to end." },
  { id: "stage", name: "Stage", blurb: "Platforms, risers and truss built to fit the venue, indoors or out." },
  { id: "sound", name: "Sound", blurb: "Line-array PA, monitors and engineers who have mixed legends live." },
  { id: "lighting", name: "Lighting", blurb: "Moving heads, washes, haze and a lighting designer on the desk." },
  { id: "band", name: "Stage bands", blurb: "Full live bands for concerts, weddings and dinner dances." },
  { id: "led", name: "LED walls", blurb: "High-brightness LED screens for stage backdrops, live feeds and visuals." },
];

// Full-size photos for the highlights reel (only 1.0 has full-size files so far)
export const photos: Photo[] = [
  nightOnePhotos[0],
  nightOnePhotos[1],
  nightOnePhotos[2],
  nightOnePhotos[3],
  { ...nightOnePhotos[4], pos: "50% 22%" },
  nightOnePhotos[5],
  nightOnePhotos[6],
  { ...nightOnePhotos[7], pos: "50% 20%" },
  nightOnePhotos[11],
  { src: "/images/poster-3.jpg", alt: "Snehaye Nagaraya 3.0 Legend Edition poster", caption: "Snehaye Nagaraya 3.0, Legend Edition", w: 1080, h: 977 },
];

// Videos. Add concert clips here:
//   { kind: "facebook", url: "https://www.facebook.com/<page>/videos/<id>/", title: "...", note: "..." }
//   { kind: "youtube", id: "<video id>", thumb: "/images/....jpg", title: "...", note: "..." }
//   { kind: "file", src: "/videos/clip.mp4", poster: "/images/....jpg", title: "...", note: "..." }
export type Video =
  | { kind: "youtube"; id: string; title: string; note: string; thumb: string }
  | { kind: "facebook"; url: string; title: string; note: string }
  | { kind: "file"; src: string; poster?: string; title: string; note: string };

export const videos: Video[] = [];
