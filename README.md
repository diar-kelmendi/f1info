# F1 Info

A Formula 1 website for the 2026 season: race results, calendar, championship standings, regulations, and a profile page for every driver and team.

![Home page](docs/home.jpg)

## Pages

| Page | What it shows |
| --- | --- |
| Home | Season overview, latest results, next race |
| Drivers | All 22 drivers, each with stats, a biography and a photo slideshow |
| Teams | All 11 teams, each with stats, a profile and a photo slideshow |
| Schedule | The race calendar, with sprint weekends marked |
| Regulations | Technical, sporting and financial rules, plus penalties |
| Standings | Driver and constructor championship tables |

The data is a snapshot taken after Round 3 (Japan, March 2026). It does not update automatically.

## Run it locally

There is nothing to install or build. Clone the repository and open `index.html` in a browser:

```bash
git clone https://github.com/diar-kelmendi/f1info.git
cd f1info
```

An internet connection is needed for Bootstrap and the flag icons, which load from a CDN.

## Built with

- HTML and CSS
- Vanilla JavaScript
- [Bootstrap 5.3](https://getbootstrap.com/)
- [flag-icons](https://github.com/lipis/flag-icons)

## Project structure

```
index.html          Home page
css/style.css       All custom styles
js/slideshow.js     Photo slideshow for the profile pages
pages/              Drivers, teams, schedule, regulations, standings
pages/drivers/      One page per driver
pages/teams/        One page per team
images/  fonts/     Photos, logos and typefaces
```

## Disclaimer

This is an unofficial fan project. It is not affiliated with or endorsed by Formula 1, the FIA, or any team. F1 names, logos, fonts, photos and profile texts belong to their respective owners.
