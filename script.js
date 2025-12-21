const records = [
    {
        coverImage: "records/hdh.jpg",
        spotifyUrl: "https://open.spotify.com/embed/album/0zSECKpU1BVnhtWwy6G27A?utm_source=generator",
        note: "an angel gives me oreos in a basement in the lower east. I hope she finds her beloved",
    },
    {
        coverImage: "records/souvlaki.jpg",
        spotifyUrl: "https://open.spotify.com/embed/album/53eHm1f3sFiSzWMaKOl98Z?utm_source=generator",
        note: "jordan makes pasta. the shape was designed at MIT, he says, to maximize sauce stickage. I didn't know they were still inventing those",
    },
    {
        coverImage: "records/panchiko.png",
        spotifyUrl: "https://open.spotify.com/embed/album/0xCCtljPkA65lyDP3CXFgr?utm_source=generator",
        note: "like dormant spores buried for decades before bursting open",
    },
    {
        coverImage: "records/aurora.png",
        spotifyUrl: "https://open.spotify.com/embed/album/24CyXZHXgFPncdizaeTnSq?utm_source=generator",
        note: "we're the same, says leonard. the bartender advises us to date many women. she likes french",
    },
    {
        coverImage: "records/blackbox.jpg",
        spotifyUrl: "https://open.spotify.com/embed/album/1PVtgkCZPW8AVll0gKsHDS?utm_source=generator",
        note: "because of ellie I am reading a book called sadly porn. I hope she found this song because of me and feels something",
    },
    {
        coverImage: "records/ok.png",
        spotifyUrl: "https://open.spotify.com/embed/album/6dVIqQ8qmQ5GBnJ9shOYGE?utm_source=generator",
        note: "somewhere here is a stack of macbeth drawings. I miss that studio and how hard it was to step around everything",
    },
    {
      coverImage: "records/carissa.webp",
      spotifyUrl: "https://open.spotify.com/embed/album/0DUYAw29meoZyNTJIbXKkf?utm_source=generator",
      note: "one day I'll take a good picture of my mother",
    },
    {
      coverImage: "records/iero.jpg",
      spotifyUrl: "https://open.spotify.com/embed/album/5GLBjxr38IOCPIbBxyJon0?utm_source=generator",
      note: "but he drove so far, she says. brooke and I tell her she doesn't have to. tomorrow we'll leave at 4, before the mosquitoes wake",
    },
    {
        coverImage: "records/either.jpg",
        spotifyUrl: "https://open.spotify.com/embed/album/5bmpvyP7UGqB4VuXmrJUMy?utm_source=generator",
        note: "how can someone so talented die so young? what is being young? I'm not young, I'm old. I'm the youngest I've ever been",
    },
    {
        coverImage: "records/carrie.webp",
        spotifyUrl: "https://open.spotify.com/embed/album/64xtjfsPHNHch0CZ7fPTjS?utm_source=generator",
        note: "thank you for knowing without my saying",
    },
    {
        coverImage: "records/parade.jpg",
        spotifyUrl: "https://open.spotify.com/embed/album/0FZK97MXMm5mUQ8mtudjuK?utm_source=generator", 
        note: "we have time for one more young boy as I pull into the garage. noah asks if his dad really said that",
    },
    {
      coverImage: "records/boa.jpg",
      spotifyUrl: "https://open.spotify.com/embed/album/7sGYAV0xv7ZfAMzIpMl8m1?utm_source=generator",
      note: "sam asks if I've seen lain. I ask him what's that",
    },
    {
      coverImage: "records/portis.jpg",
      spotifyUrl: "https://open.spotify.com/embed/album/3539EbNgIdEDGBKkUf4wno?utm_source=generator",
      note: "it's good for everyone to have a hobby, says my manager",
    },
    {
      coverImage: "records/msi.webp",
      spotifyUrl: "https://open.spotify.com/embed/album/4fIVLcTjPnagYnDmTivhiY?utm_source=generator",
      note: "madi and I agree, 3000 miles apart: if we ever perform, we better bring this level of energy. I pedal a little harder",
    },
    {
      coverImage: "records/currents.png",
      spotifyUrl: "https://open.spotify.com/embed/album/79dL7FLiJFOO0EoehUHQBv?utm_source=generator",
      note: "it'll be in the desert, but the research is interesting. in this little chinese town, we look out on perfect waters",
    },
    {
        coverImage: "records/teatro.jpg",
        spotifyUrl: "https://open.spotify.com/embed/album/7KF1Ain9mYYlg5M46g0i4A?utm_source=generator",
        note: "as roman as it gets. grandma sees the colosseum and asks where the tigers are",
    },
    {
        coverImage: "records/michigan.jpg",
        spotifyUrl: "https://open.spotify.com/embed/album/2XOwIbRcNFIBFvGEHDSBQk?utm_source=generator",
        note: "I was much more authoritarian as an eighth grader. I wonder how mr. jorgens is doing",
    },
    {
        coverImage: "records/bullets.jpg",
        spotifyUrl: "https://open.spotify.com/embed/album/3VSl97ITIbXoFQvx2DQ605?utm_source=generator",
        note: "it's like a shitty video of someone you love, I say",
    },
    {
        coverImage: "records/celeste.png",
        spotifyUrl: "https://open.spotify.com/embed/album/3bqEvlGHE4amqPGZtdMnep?utm_source=generator",
        note: "the branches scrape against my window. I fall asleep with my clothes on and computer open for the fifth night in a row",
    },
    {
        coverImage: "records/amama.jpg",
        spotifyUrl: "https://open.spotify.com/embed/album/6V4aP2jvCLc1McVX6HPmdo?utm_source=generator",
        note: "I think something true is slipping away from me. all I see are fig leaves and something automatic",
    },
    {
        coverImage: "records/willow.jpg",
        spotifyUrl: "https://open.spotify.com/embed/album/5jsfwcWxZIPtF5aaWx0mlL?utm_source=generator",
        note: "the question doesn't really matter. every life could be a good one",
    },
    {
        coverImage: "records/requiem.jpg",
        spotifyUrl: "https://open.spotify.com/embed/album/6u5CN9S9a9V5VpKT2NGduB?utm_source=generator",
        note: "hahn and I sit in annenberg before we go on stage. I sing the tenor part and he does the soprano",
    },
    {
        coverImage: "records/ends.jpg",
        spotifyUrl: "https://open.spotify.com/embed/album/5kGUy2eONqGocT26fvKo9v?utm_source=generator",
        note: "jess sits in the empty dining hall with me. everyone's moving out east. I can't stop looking that way",
    },
    {
        coverImage: "records/revenge.jpg",
        spotifyUrl: "https://open.spotify.com/embed/album/3DuiGV3J09SUhvp8gqNx8h?utm_source=generator",
        note: "heavyn help me",
    },
    {
        coverImage: "records/huron.jpg",
        spotifyUrl: "https://open.spotify.com/embed/album/0Rfqw98N7kZ4qVPGWvt8Gn?utm_source=generator",
        note: "juliet is so beautiful when she's concentrating on her guitar. we say one day we'll record a duet",
    },
    {
        coverImage: "records/am.png",
        spotifyUrl: "https://open.spotify.com/embed/album/78bpIziExqiI9qztvNFlQu?utm_source=generator",
        note: "if I go downtown, there are faces I no longer recognize, and faces I hope won't recognize me",
    },
    {
        coverImage: "records/name.png",
        spotifyUrl: "https://open.spotify.com/embed/album/531pUFZ1BbEhfXDxitF8TU?utm_source=generator",
        note: "daniela gushes about every scene before it happens. I open this again under suburban moonlight. here I am, back in this place",
    },
    {
        coverImage: "records/manic.webp",
        spotifyUrl: "https://open.spotify.com/embed/album/68enXe5XcJdciSDAZr0Alr?utm_source=generator",
        note: "josh writes about chess in a booklet. every year the kids read it and hope to meet the captains, but the crowd shrinks",
    },
    {
        coverImage: "records/jaws.jpg",
        spotifyUrl: "https://open.spotify.com/embed/album/5Am1LFOFRwS94TaVzrFQwZ?utm_source=generator",
        note: "in this courtyard, the cherry blossom tree sways violently. it's all blurry on this camera. as if animated, a shower of pink. homework calls",
    },
    {
        coverImage: "records/muse.jpg",
        spotifyUrl: "https://open.spotify.com/embed/album/2Eq6RyxCm7qEAF2YLOxa4s?utm_source=generator",
        note: "every song sounds the same, simon and I agree. still, I hum to myself. mussolini's dead, says the security guard",
    },
    {
        coverImage: "records/sus.png",
        spotifyUrl: "https://open.spotify.com/embed/album/2UehMLybYgLuuNHRNJpbCB?utm_source=generator",
        note: "it's cold as hell in steve's basement. kittens are exploding and his mom brings out the ice cream. do I have brothers?",
    },
    {
        coverImage: "records/koy.jpg",
        spotifyUrl: "https://open.spotify.com/embed/album/0I5Te5Oi0Cbes6nwEe4uFV?utm_source=generator",
        note: "swati says she's staying up to work tonight, but I know she'll be fast asleep by the time I'm back. the shower runs",
    },
    {
        coverImage: "records/turandot.jpg",
        spotifyUrl: "https://open.spotify.com/embed/album/4MgEjX6gD7TJcgr47E4RTZ?utm_source=generator",
        note: "everyone be quiet. dad turns the dial higher as I round the mountain curves all yellow. california is extra dry this year",
    },
    {
        coverImage: "records/lumineers.jpg",
        spotifyUrl: "https://open.spotify.com/embed/album/26HAAGfOhnc0CqqcHoaQGD?utm_source=generator",
        note: "a man would never use the word tamed, says asher.",
    },
    {
        coverImage: "records/cranberries.jpg",
        spotifyUrl: "https://open.spotify.com/embed/album/6E2UIe7qUVYi6v2fVbGddX?utm_source=generator",
        note: "you sounded like an older woman, says catherine. she raises the bottle to her lips and I remember her first beer, across the pacific",
    },
    {
        coverImage: "records/norman.webp",
        spotifyUrl: "https://open.spotify.com/embed/album/5XpEKORZ4y6OrCZSKsi46A?utm_source=generator",
        note: "I hope coco survives the mountains. these google drive files are quite large",
    },
    {
        coverImage: "records/lsd.jpg",
        spotifyUrl: "https://open.spotify.com/embed/album/3CooFtn84cBTR3rmfkda5v?utm_source=generator",
        note: "I wanted to bring the snow home, but then it was just a cup of water. I forgot it in the back of the freezer",
    },
    {
        coverImage: "records/gecs.jpg",
        spotifyUrl: "https://open.spotify.com/embed/album/2uhB1KivbFnlkARpbd0Cvu?utm_source=generator",
        note: "it's just an anthropological study for lucy",
    },
    {
        coverImage: "records/ratstallion.jpg",
        spotifyUrl: "https://open.spotify.com/embed/album/4XeXakYMww3mJCPsTrYjBl?utm_source=generator",
        note: "my ratwife connie",
    },
    {
        coverImage: "records/gec.jpg",
        spotifyUrl: "https://open.spotify.com/embed/album/2uhB1KivbFnlkARpbd0Cvu?utm_source=generator",
        note: "I'll never update this",
    },
    {
        coverImage: "records/stroke.jpg",
        spotifyUrl: "https://open.spotify.com/embed/album/2xkZV2Hl1Omi8rk2D7t5lN?utm_source=generator",
        note: "let me guess, you like the strokes? typical",
    },
];
  
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
    }
} 
  
function createRecordCard(record, index) {
    const card = document.createElement("article");
    card.className = "record-card";
    card.dataset.index = index;
  
    card.innerHTML = `
      <div class="record-inner">
        <div class="record-face record-front">
          <img class="record-cover" src="${record.coverImage}" alt="${record.title} cover" />
        </div>
        <div class="record-face record-back">
          <p class="record-note">${record.note}</p>
          <a class="spotify-link"
            href="${record.spotifyUrl}"
            target="_blank"
            rel="noopener noreferrer">
            <img src="spotify.webp" alt="listen" class="spotify-icon" />
          </a>
        </div>
      </div>
    `;
  
    return card;
}
  
function initRecordGrid() {
    const grid = document.getElementById("record-grid");
    shuffle(records);
    records.forEach((record, i) => {
      const card = createRecordCard(record, i);
      grid.appendChild(card);
    });
}
  
document.addEventListener("DOMContentLoaded", initRecordGrid);