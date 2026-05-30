const movies = [
  {
    id: 1,
    title: "Interstellar",
    poster:
      "https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg",
    genre: "Sci-Fi",
    rating: 8.7,
    duration: "2h 49m",
    releaseYear: 2014,
    description:
      "A team of astronauts travel through a wormhole in space to save humanity.",
  },

  {
    id: 2,
    title: "Inception",
    poster:
      "https://upload.wikimedia.org/wikipedia/en/7/7f/Inception_ver3.jpg",
    genre: "Sci-Fi",
    rating: 8.8,
    duration: "2h 28m",
    releaseYear: 2010,
    description:
      "A thief enters people's dreams to steal secrets and plant ideas.",
  },

  {
    id: 3,
    title: "The Dark Knight",
    poster:
      "https://upload.wikimedia.org/wikipedia/en/8/8a/Dark_Knight.jpg",
    genre: "Action",
    rating: 9.0,
    duration: "2h 32m",
    releaseYear: 2008,
    description:
      "Batman faces the Joker, a criminal mastermind causing chaos in Gotham.",
  },

  {
    id: 4,
    title: "Avengers: Endgame",
    poster:
      "https://upload.wikimedia.org/wikipedia/en/0/0d/Avengers_Endgame_poster.jpg",
    genre: "Superhero",
    rating: 8.4,
    duration: "3h 1m",
    releaseYear: 2019,
    description:
      "The Avengers assemble for one final battle against Thanos.",
  },

  {
    id: 5,
    title: "Parasite",
    poster:
      "https://upload.wikimedia.org/wikipedia/en/5/53/Parasite_%282019_film%29.png",
    genre: "Thriller",
    rating: 8.5,
    duration: "2h 12m",
    releaseYear: 2019,
    description:
      "A poor family slowly infiltrates the lives of a wealthy household.",
  },

  {
    id: 6,
    title: "Joker",
    poster:
      "https://upload.wikimedia.org/wikipedia/en/e/e1/Joker_%282019_film%29_poster.jpg",
    genre: "Drama",
    rating: 8.4,
    duration: "2h 2m",
    releaseYear: 2019,
    description:
      "A mentally troubled comedian transforms into Gotham's Joker.",
  },

  {
    id: 7,
    title: "Fight Club",
    poster:
      "https://upload.wikimedia.org/wikipedia/en/f/fc/Fight_Club_poster.jpg",
    genre: "Drama",
    rating: 8.8,
    duration: "2h 19m",
    releaseYear: 1999,
    description:
      "An office worker forms an underground fight club with a soap maker.",
  },

  {
    id: 8,
    title: "The Matrix",
    poster:
      "https://upload.wikimedia.org/wikipedia/en/c/c1/The_Matrix_Poster.jpg",
    genre: "Sci-Fi",
    rating: 8.7,
    duration: "2h 16m",
    releaseYear: 1999,
    description:
      "A hacker discovers reality is a simulation controlled by machines.",
  },

  {
    id: 9,
    title: "John Wick",
    poster:
      "https://upload.wikimedia.org/wikipedia/en/9/98/John_Wick_TeaserPoster.jpg",
    genre: "Action",
    rating: 7.4,
    duration: "1h 41m",
    releaseYear: 2014,
    description:
      "A retired hitman seeks revenge after gangsters attack him.",
  },

  {
    id: 10,
    title: "Spider-Man: No Way Home",
    poster:
      "https://upload.wikimedia.org/wikipedia/en/0/00/Spider-Man_No_Way_Home_poster.jpg",
    genre: "Superhero",
    rating: 8.2,
    duration: "2h 28m",
    releaseYear: 2021,
    description:
      "Spider-Man faces villains from multiple universes.",
  },

  {
    id: 11,
    title: "Titanic",
    poster:
      "https://upload.wikimedia.org/wikipedia/en/2/22/Titanic_poster.jpg",
    genre: "Romance",
    rating: 7.9,
    duration: "3h 14m",
    releaseYear: 1997,
    description:
      "A love story unfolds aboard the ill-fated Titanic ship.",
  },

  {
    id: 12,
    title: "Gladiator",
    poster:
      "https://upload.wikimedia.org/wikipedia/en/8/8d/Gladiator_ver1.jpg",
    genre: "Action",
    rating: 8.5,
    duration: "2h 35m",
    releaseYear: 2000,
    description:
      "A Roman general seeks revenge against a corrupt emperor.",
  },

  {
    id: 13,
    title: "The Shawshank Redemption",
    poster:
      "https://upload.wikimedia.org/wikipedia/en/8/81/ShawshankRedemptionMoviePoster.jpg",
    genre: "Drama",
    rating: 9.3,
    duration: "2h 22m",
    releaseYear: 1994,
    description:
      "Two imprisoned men bond over years while finding hope and redemption.",
  },

  {
    id: 14,
    title: "Forrest Gump",
    poster:
      "https://upload.wikimedia.org/wikipedia/en/6/67/Forrest_Gump_poster.jpg",
    genre: "Drama",
    rating: 8.8,
    duration: "2h 22m",
    releaseYear: 1994,
    description:
      "The story of a simple man witnessing major historical events.",
  },

  {
    id: 15,
    title: "The Godfather",
    poster:
      "https://upload.wikimedia.org/wikipedia/en/1/1c/Godfather_ver1.jpg",
    genre: "Crime",
    rating: 9.2,
    duration: "2h 55m",
    releaseYear: 1972,
    description:
      "The aging patriarch transfers control of his empire to his son.",
  },

  {
    id: 16,
    title: "Iron Man",
    poster:
      "https://upload.wikimedia.org/wikipedia/en/0/00/Iron_Man_poster.jpg",
    genre: "Superhero",
    rating: 7.9,
    duration: "2h 6m",
    releaseYear: 2008,
    description:
      "Tony Stark builds a powerful suit after being captured.",
  },

  {
    id: 17,
    title: "Doctor Strange",
    poster:
      "https://upload.wikimedia.org/wikipedia/en/c/c7/Doctor_Strange_poster.jpg",
    genre: "Superhero",
    rating: 7.5,
    duration: "1h 55m",
    releaseYear: 2016,
    description:
      "A surgeon learns mystical arts after a tragic accident.",
  },

  {
    id: 18,
    title: "Black Panther",
    poster:
      "https://upload.wikimedia.org/wikipedia/en/d/d6/Black_Panther_%28film%29_poster.jpg",
    genre: "Superhero",
    rating: 7.3,
    duration: "2h 14m",
    releaseYear: 2018,
    description:
      "The king of Wakanda fights to protect his nation.",
  },

  {
    id: 19,
    title: "Deadpool",
    poster:
      "https://upload.wikimedia.org/wikipedia/en/4/46/Deadpool_poster.jpg",
    genre: "Action",
    rating: 8.0,
    duration: "1h 48m",
    releaseYear: 2016,
    description:
      "A mercenary gains powers and seeks revenge with humor.",
  },

  {
    id: 20,
    title: "The Batman",
    poster:
      "https://upload.wikimedia.org/wikipedia/en/8/87/The_Batman_%28film%29_poster.jpg",
    genre: "Action",
    rating: 7.8,
    duration: "2h 56m",
    releaseYear: 2022,
    description:
      "Batman uncovers corruption while hunting the Riddler.",
  },

  {
    id: 21,
    title: "Avatar",
    poster:
      "https://upload.wikimedia.org/wikipedia/en/d/d6/Avatar_%282009_film%29_poster.jpg",
    genre: "Sci-Fi",
    rating: 7.9,
    duration: "2h 42m",
    releaseYear: 2009,
    description:
      "Humans invade Pandora for resources and face resistance.",
  },

  {
    id: 22,
    title: "Top Gun: Maverick",
    poster:
      "https://upload.wikimedia.org/wikipedia/en/1/13/Top_Gun_Maverick_Poster.jpg",
    genre: "Action",
    rating: 8.3,
    duration: "2h 11m",
    releaseYear: 2022,
    description:
      "Maverick trains young pilots for a dangerous mission.",
  },

  {
    id: 23,
    title: "The Conjuring",
    poster:
      "https://upload.wikimedia.org/wikipedia/en/1/1f/Conjuring_poster.jpg",
    genre: "Horror",
    rating: 7.5,
    duration: "1h 52m",
    releaseYear: 2013,
    description:
      "Paranormal investigators help a haunted family.",
  },

  {
    id: 24,
    title: "Shutter Island",
    poster:
      "https://upload.wikimedia.org/wikipedia/en/7/76/Shutterislandposter.jpg",
    genre: "Thriller",
    rating: 8.2,
    duration: "2h 18m",
    releaseYear: 2010,
    description:
      "A detective investigates a disappearance at a mental hospital.",
  },

  {
    id: 25,
    title: "The Wolf of Wall Street",
    poster:
      "https://upload.wikimedia.org/wikipedia/en/1/12/The_Wolf_of_Wall_Street_%282013%29.png",
    genre: "Drama",
    rating: 8.2,
    duration: "3h",
    releaseYear: 2013,
    description:
      "The rise and fall of a corrupt stockbroker on Wall Street.",
  },
];

export default movies;