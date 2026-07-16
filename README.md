# Galton Board Simulation

An interactive Galton board simulation that demonstrates how repeated binary decisions produce a binomial distribution—and how that distribution begins to resemble the familiar bell curve as more balls are dropped.

## Why I Built It

Normal distributions have come up repeatedly throughout my learning, whether in school statistics classes or through my own exploration. I understood the concept mathematically, but it often still felt abstract.

Building this project gave me a more tangible way to see the process unfold. Each ball makes a series of simple left-or-right decisions as it moves through the board. Individually, those decisions are random. Across many balls, however, a clear distribution begins to emerge.

Watching that pattern form made the underlying probability feel much more intuitive than simply looking at a formula or static chart.

## What the Simulation Demonstrates

The project helps visualize several related ideas:

- Repeated independent binary decisions
- The binomial distribution
- Random variation across smaller samples
- Increasingly stable patterns as the sample size grows

The result is a simple example of how predictable statistical patterns can emerge from many unpredictable individual events.

## Run the Project Locally

```bash
git clone <repository-url>
cd app
npm install
npm run dev
```

Then open the local development URL shown in your terminal.

## Inspiration

The idea was inspired by a video from [Veritasium](https://www.youtube.com/watch?v=AUmHqD0lGHo), whose explanation of the Galton board helped connect the physical experiment with the probability concepts behind it.
