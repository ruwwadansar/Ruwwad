RUWWAD SPORTS DASHBOARD

Files:
- activity-sports.html: replace the existing sports page.
- sports-dashboard.css: dashboard styling.
- sports-data.js: the only file you normally edit to add sports events and results.
- sports-dashboard.js: automatic calculations and modal behaviour; leave unchanged.

Upload all files to the same folder as your existing HTML pages. Keep your existing style.css, script.js and images/ruwwad-logo.jpg.

In sports-data.js, add an event inside the events array:
{
  name: "100m Running Boys",
  status: "finished",
  winners: [
    { place: 1, name: "Student A", group: "Blue" },
    { place: 2, name: "Student B", group: "Red" },
    { place: 3, name: "Student C", group: "Green" }
  ]
}

Use group names exactly: Red, Green, Blue, White.
For an event not yet finished, use status: "upcoming" and winners: [].
Default scoring is 5 points for first, 3 for second, 1 for third. Edit the points object if RUWWAD uses another scoring system. Set totalStudents to the confirmed participant count.

The donut chart represents each group's share of total points and recalculates automatically from finished event results. This is a static GitHub Pages site, so commit changes to sports-data.js to publish updated results. The events list starts empty so no sample or invented winners appear.
