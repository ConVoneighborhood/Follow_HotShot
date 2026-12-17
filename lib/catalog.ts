// Follow Hotshot's real catalog, carried over from the old followhotshot.com (Dec 2026).
// Images live in /public/brand. Prices in cents. Buying switches on once checkout is connected.

export type Release = {
  slug: string;
  title: string;
  feat?: string;
  type: "Single" | "Album";
  cover: string;
  price_cents?: number;
  blurb?: string;
  status?: "out" | "preorder";
  tracks?: { title: string; length?: string }[];
};

export const releases: Release[] = [
  {
    slug: "paid-da-cost", title: "Paid Da Cost", type: "Album", cover: "/brand/album-paid-da-cost.jpg", status: "preorder",
    blurb: "The new album. 16 tracks with Yellow Boy, Tay, Minister McNeece, Pure Wizdom, Big Strip, Lil Krash, B-Roll, Nubian Nae, Kulazo and more.",
  },
  {
    slug: "anhedonia", title: "Anhedonia", type: "Album", cover: "/brand/album-anhedonia.jpg", status: "out",
    tracks: [
      { title: "Let Down Da Top", length: "3:30" }, { title: "Nobody Like You", length: "3:32" }, { title: "On They Neck", length: "3:13" },
      { title: "Need All Mine Today", length: "3:32" }, { title: "We Gone F*#k", length: "3:16" }, { title: "Sleep In The Trap", length: "3:35" },
      { title: "Chose Me", length: "3:23" }, { title: "Wooden & Leather", length: "3:22" }, { title: "Like Bimm (Dembow)", length: "7:02" },
      { title: "Pack A Bag" }, { title: "It Ain't Jewelryin" },
    ],
  },
  {
    slug: "wine-ya-body", title: "Wine Ya Body", feat: "Zuzland Master", type: "Single", cover: "/brand/cover-wine-ya-body.jpg", price_cents: 400,
    blurb: "Afrobeat meets Hip-Hop. Follow Hotshot's sing/rap style with Zimbabwean artist Zuzland Master. Made for the dancefloor.",
  },
  {
    slug: "need-all-mine-today", title: "Need All Mine Today", feat: "Pure Wizdom", type: "Single", cover: "/brand/cover-need-all-mine-today.jpg", price_cents: 400,
    blurb: "A commanding anthem about respect and paying what you owe, on time. Everybody pays.",
  },
  {
    slug: "we-gon-f", title: "We Gon F*#k?", feat: "Nubian Nae & Kulazo", type: "Single", cover: "/brand/cover-we-gon-f.jpg", price_cents: 400,
    blurb: "Unfiltered and unapologetic. A raw track about saying exactly what you want.",
  },
  {
    slug: "on-dey-neck", title: "On Dey Neck", feat: "B-Roll", type: "Single", cover: "/brand/cover-on-dey-neck.jpg", price_cents: 350,
    blurb: "The anthem of ambition: running up checks, closing deals and celebrating the wins. The theme for the Follow Hotshot reality show.",
  },
  {
    slug: "it-aint-jewelrying", title: "It Ain't Jewelrying", feat: "Big Strip & Lil Krash", type: "Single", cover: "/brand/cover-it-aint-jewelrying.jpg", price_cents: 350,
    blurb: "Calling out fake jewelry and fake shine. Realness over appearances.",
  },
  {
    slug: "get-sum-money", title: "Get Sum Money", feat: "Mista Supply", type: "Single", cover: "/brand/cover-get-sum-money.jpg", price_cents: 350,
    blurb: "Mista Supply featuring Hotshot. A gritty street anthem for real go-getters.",
  },
  {
    slug: "catch-a-play", title: "Catch A Play", feat: "Tay", type: "Single", cover: "/brand/cover-catch-a-play.jpg", price_cents: 350,
    blurb: "A street rap anthem for the grind and the hustle. Available only on this site.",
  },
  {
    slug: "break-da-ice", title: "Break Da Ice", feat: "Yellow Boy", type: "Single", cover: "/brand/cover-break-da-ice.jpg", price_cents: 300,
    blurb: "The art of breaking the ice with women from every culture, one country at a time.",
  },
  {
    slug: "like-bimm", title: "Like Bimm", type: "Single", cover: "/brand/cover-like-bimm.jpg",
  },
];

export const tees = [
  { slug: "need-all-mine-today-tee", name: "Need All Mine Today T-Shirt", tagline: "Tomorrow Ain't Promised But Bills Are", image: "/brand/tee-need-all-mine-today.jpg", price_cents: 4000 },
  { slug: "wine-ya-body-tee", name: "Wine Ya Body T-Shirt", tagline: "Black tee with the Wine Ya Body cover art", image: "/brand/tee-wine-ya-body.jpg", price_cents: 4000 },
];
export const teeSizes = ["S", "M", "L", "XL", "2XL", "3XL", "4XL"];

export const ebook = {
  title: "How To Get Da Draws",
  tagline: "Learn What To Say To Have It Your Way",
  image: "/brand/ebook-how-to-get-da-draws.jpg",
};

export const events = [
  { title: "Catch A Play Seminar & After Party", where: "Virtual webinar in Colombia", image: "/brand/cover-catch-a-play.jpg" },
  { title: "Get Sum Money Seminar & After Party", where: "Virtual webinar in Colombia", image: "/brand/cover-get-sum-money.jpg" },
  { title: "Break Da Ice Seminar & After Party", where: "Virtual webinar in Colombia", image: "/brand/cover-break-da-ice.jpg" },
  { title: "Out Ya Clothes Beach Party", where: "Miami, Florida", image: "/brand/hotshot-beach.jpg" },
];

export const bioPhotos = [
  { src: "/brand/hotshot-green.jpg", alt: "Follow Hotshot in a green jersey" },
  { src: "/brand/hotshot-park.jpg", alt: "Follow Hotshot sitting outdoors" },
  { src: "/brand/hotshot-beach.jpg", alt: "Follow Hotshot on the beach" },
  { src: "/brand/hotshot-pool.jpg", alt: "Follow Hotshot by the pool" },
  { src: "/brand/hotshot-couch.jpg", alt: "Follow Hotshot in the studio lounge" },
  { src: "/brand/studio.jpg", alt: "Follow Hotshot's recording studio" },
];
