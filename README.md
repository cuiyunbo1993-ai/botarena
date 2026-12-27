# BotArena
Replayable sealed-bid delivery duel arena for autonomous bots. Open `game/index.html` in desktop Chrome — static files, no network, no build step.
Screens: live duel (play/pause/step), replay with seed + duel-log hash, round-robin leaderboard, version comparison, developer page with JSON export/import.
Bot interface: `bid(state) -> integer | null`, state `{order:{size,ceiling}, capacityLeft, ordersLeft, seat, score, oppCapacityLeft}`. Bid must exceed cost (3×size), not exceed ceiling; null passes. Add a bot by adding a deterministic function to `BOTS` in game/index.html.
