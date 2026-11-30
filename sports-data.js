/* Edit this file to enter events and confirmed results.
   Default scoring: 1st = 5 points, 2nd = 3 points, 3rd = 1 point.
   Change these numbers if your sports meet uses a different scoring system. */
window.RUWWAD_SPORTS = {
  groups: [
    { name: "Red", color: "#ff686d" },
    { name: "Green", color: "#16c99a" },
    { name: "Blue", color: "#1557c0" },
    { name: "White", color: "#cfd4dc" }
  ],
  points: { first: 5, second: 3, third: 1 },
  totalStudents: 0,
  events: [
    /* Add actual events here. Example:
    {
      name: "100m Running Boys",
      status: "finished",
      winners: [
        { place: 1, name: "Winner name", group: "Blue" },
        { place: 2, name: "Second name", group: "Red" },
        { place: 3, name: "Third name", group: "Green" }
      ]
    },
    {
      name: "Long Jump Girls",
      status: "upcoming",
      winners: []
    }
    */
   {
      name: "Chess Girls",
      status: "finished",
      winners: [
        { place: 1, name: "Mufliha", group: "Green" },
        { place: 2, name: "Hishana Thesni", group: "White" },
        { place: 3, name: "Minnath", group: "Red" }
      ]
    },
    {
      name: "Chess Boys",
      status: "finished",
      winners: [
        { place: 1, name: "Nufais", group: "White" },
        { place: 2, name: "Ishaq", group: "Blue" },
        { place: 3, name: "Sahad", group: "Blue" }
      ]
    },
    {
      name: "Arm Wrestling Girls",
      status: "upcoming",
      winners: []
    },
    {
      name: "Arm Wrestling Boys",
      status: "finished",
      winners: [
        { place: 1, name: "Adeel Abdurahman", group: "Blue" },
        { place: 2, name: "Nabeel Abdul Bari", group: "Green" },
        { place: 3, name: "Hani Muhammad Shareef", group: "White" }
      ]
    },
    {
      name: "Rubix Cube Girls",
      status: "upcoming",
      winners: []
    },
    {
      name: "Rubix Cube Boys",
      status: "upcoming",
      winners: []
    },
    {
      name: "Table Tennis Girls",
      status: "upcoming",
      winners: []
    },
    {
      name: "Table Tennis Boys",
      status: "upcoming",
      winners: []
    },


  ]
};
