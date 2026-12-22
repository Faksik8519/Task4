# Rock-Paper-Scissors Game (Task 4)

Web application implementing a one-player Rock-Paper-Scissors game with customizable moves and HMAC-based fairness verification.

## Features

- Default configuration: 3 moves (Rock, Scissors, Paper).
- Configurable moves: arbitrary odd number ≥ 3, with random "nice" names for new moves.
- Drag-and-drop reordering of moves in settings.
- Nontransitive win/lose rules defined by move order: each move beats the next `(N-1)/2` moves in the circle.
- HMAC-SHA256 fairness check: computer commits to its move before the player chooses, reveals key and move after, player can verify.
- Game result: win / lose / draw.
- Settings persisted in `localStorage`.

## Tech stack

- ASP.NET Core MVC (.NET 10)
- Bootstrap 5 (CDN)
- SortableJS (CDN) for drag-and-drop
- Vanilla JavaScript for client logic

## How to run locally

```bash
dotnet run
