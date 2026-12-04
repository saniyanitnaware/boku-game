import random
import time

TOTAL_ROUNDS = 5
MAX_LIVES = 5
POINTS_WIN = 100
POINTS_DRAW = 25
LIFE_BONUS = 50

CATS = {
    "1": {
        "name": "Rosie",
        "coat": "Blush Cream",
        "paw_style": "Creamy white paw with soft pink tabby stripes & rosy toe beans",
        "face": "(=^o^=)",
    },
    "2": {
        "name": "Lila",
        "coat": "Lavender",
        "paw_style": "Pastel lavender paw with crisp white tips & lilac toe beans",
        "face": "(=^-^=)",
    },
    "3": {
        "name": "Peony",
        "coat": "Peach Calico",
        "paw_style": "Warm cream paw with peach calico spots & coral-pink toe beans",
        "face": "(=^w^=)",
    },
    "4": {
        "name": "Plum",
        "coat": "Smoky Plum",
        "paw_style": "Smoky plum paw with soft berry cuff & pastel-pink toe beans",
        "face": "(=^._.^=)",
    },
}

PAW_ART = {
    "rock": [
        "   .-----.   ",
        "  ( o o o )  [Closed Cat Paw]",
        "   \\_____/   ",
    ],
    "paper": [
        "  o  o  o  o  ",
        " (   (<3)   ) [Open Paw + Pink Toe Beans]",
        "   \\______/   ",
    ],
    "scissors": [
        "   ^  ^  ^  ^  ",
        "  (o  o  o  o) ",
        " (    (<3)    ) [Splayed Paw + Claws Out!]",
        "   \\________/  ",
    ],
}

MOVE_ALIASES = {
    "1": "rock",
    "r": "rock",
    "rock": "rock",
    "2": "paper",
    "p": "paper",
    "paper": "paper",
    "3": "scissors",
    "s": "scissors",
    "scissors": "scissors",
}

WIN_REASONS = {
    ("rock", "scissors"): "Rock crushes Scissors!",
    ("paper", "rock"): "Paper covers Rock!",
    ("scissors", "paper"): "Scissors cuts Paper!",
}

MUSIC_NOTES = [
    "~ (C5 - E5 - G5 - A5) Cozy Music Box ~",
    "~ (A4 - C5 - E5 - G5) Soft Lavender Chime ~",
    "~ (F4 - A4 - C5 - E5) Pastel Paw Waltz ~",
    "~ (G4 - B4 - D5 - G5) Sleepy Kitty Lullaby ~",
]


def divider(char="=", width=62):
    print(char * width)


def format_hearts(lives):
    filled = ["<3"] * lives
    empty = [".."] * (MAX_LIVES - lives)
    return " ".join(filled + empty)


def print_paw_preview(owner_label, paw_desc, move):
    print(f"  {owner_label} -> {move.upper()} ({paw_desc})")
    for line in PAW_ART[move]:
        print(f"    {line}")


def print_party_pop():
    print()
    print("  \\o/  *  .  ~  *  \\o/  *  .  ~  *  \\o/")
    print("  ==========================================")
    print("   * * YAYYY! 2 WINS! CONGRATULATIONS! * *")
    print("     Purr-fect paw power! Keep going! <3")
    print("  ==========================================")
    print("   *   +   *   ~   *   +   *   ~   *   +")


def welcome_and_setup():
    divider("=")
    print("         /\\_/\\    b o k u    /\\_/\\")
    print("        ( ^.^ )  Cat-Paw RPS ( ^.^ )")
    print("         > ^ <                > ^ <")
    divider("=")
    print("Welcome to boku! Ready to play, little paw? <3")
    print("\nCute Cat-Paw Previews:")
    print("  1 / R -> Rock     : Closed cat paw")
    print("  2 / P -> Paper    : Open cat paw with pink toe beans")
    print("  3 / S -> Scissors : Splayed cat paw with claws out & toe beans")
    print("\n5-Round Rules vs Kitty Bot:")
    print("  - Every match lasts 5 rounds and you start with 5 lives (<3).")
    print(f"  - Win = +{POINTS_WIN} pts | Draw = +{POINTS_DRAW} pts | Loss/Timeout = -1 life")
    print("  - Reach 2 wins for a Yayyy! Party Pop celebration!")
    print(f"  - End Bonus = +{LIFE_BONUS} pts per remaining life!")
    divider("-")

    print("\nChoose your kitty:")
    for key, cat in CATS.items():
        print(f"  [{key}] {cat['name']:<6} {cat['face']} - {cat['coat']}")
        print(f"      Paw Pattern: {cat['paw_style']}")

    while True:
        cat_choice = input("\nEnter kitty number (1-4): ").strip()
        if cat_choice in CATS:
            chosen_cat = CATS[cat_choice]
            break
        print("Oops! Please type 1, 2, 3, or 4.")

    print("\nSet your game pace (Match length: 5 rounds):")
    print("  [1] 10s Normal  (Cozy & relaxed)")
    print("  [2]  5s Fast    (Quick paw reflexes!)")

    while True:
        speed_choice = input("\nEnter speed (1 or 2): ").strip()
        if speed_choice == "1":
            timer_limit = 10
            break
        if speed_choice == "2":
            timer_limit = 5
            break
        print("Oops! Please type 1 for 10s Normal or 2 for 5s Fast.")

    print("\nCozy Background Music Option:")
    print("  (Text-only compilers cannot play audio, so Music On shows cozy melody cues)")
    print("  [1] Music On")
    print("  [2] Music Off")

    while True:
        music_choice = input("\nEnter music choice (1 or 2): ").strip()
        if music_choice in ("1", "2"):
            music_on = music_choice == "1"
            break
        print("Oops! Please type 1 for Music On or 2 for Music Off.")

    music_label = "On" if music_on else "Off"
    print(
        f"\nSelected: {chosen_cat['name']} ({chosen_cat['coat']}) | "
        f"Pace: {timer_limit}s | Music: {music_label}"
    )
    input("Press Enter to Start Game -> ")
    return chosen_cat, timer_limit, music_on


def determine_outcome(player_move, bot_move):
    if player_move == bot_move:
        return "draw"
    if (player_move, bot_move) in WIN_REASONS:
        return "win"
    return "loss"


def play_match(chosen_cat, timer_limit, music_on):
    player_score = 0
    bot_score = 0
    lives = MAX_LIVES
    wins = 0
    draws = 0
    losses = 0
    history = []
    celebrated_two_wins = False

    round_num = 1
    while round_num <= TOTAL_ROUNDS:
        print()
        divider("=")
        print(
            f"  boku Arena  |  Round {round_num} / {TOTAL_ROUNDS}  |  Timer Limit: {timer_limit}s"
        )
        print(
            f"  Your Score ({chosen_cat['name']}): {player_score}   |   "
            f"Kitty Bot: {bot_score}"
        )
        print(f"  Lives: [{format_hearts(lives)}] ({lives}/{MAX_LIVES})")
        if music_on:
            print(f"  Music ON: {MUSIC_NOTES[(round_num - 1) % len(MUSIC_NOTES)]}")
        else:
            print("  Music OFF (type MUSIC anytime to turn on)")
        divider("-")
        print("  Moves: [1 / R] Rock   [2 / P] Paper   [3 / S] Scissors")
        print("         (Type MUSIC to toggle music, or RESET to restart match)")

        start_time = time.monotonic()
        timed_out = False
        player_move = None
        raw = ""

        while True:
            raw = input(f"\nYour move ({timer_limit}s): ").strip().lower()
            elapsed = time.monotonic() - start_time

            if raw == "music":
                music_on = not music_on
                status = "ON" if music_on else "OFF"
                print(f"  [Music] Background music is now {status}.")
                continue

            if raw == "reset":
                print("\n[Reset] Restarting match from Round 1...")
                player_score = 0
                bot_score = 0
                lives = MAX_LIVES
                wins = 0
                draws = 0
                losses = 0
                history = []
                celebrated_two_wins = False
                round_num = 1
                break

            if raw in MOVE_ALIASES:
                if elapsed > timer_limit:
                    timed_out = True
                else:
                    player_move = MOVE_ALIASES[raw]
                break

            print("Please enter 1/2/3, R/P/S, MUSIC, or RESET.")

        if raw == "reset":
            continue

        bot_move = random.choice(["rock", "paper", "scissors"])

        print()
        divider("*")
        print(f"  ROUND {round_num} SHOWDOWN! (Answered in {elapsed:.1f}s)")

        if timed_out:
            losses += 1
            lives = max(0, lives - 1)
            bot_score += POINTS_WIN
            print(f"  {chosen_cat['name']} -> TIME'S UP! (Over {timer_limit}s limit)")
            print_paw_preview("Kitty Bot", "Silver-lilac paw", bot_move)
            print("  Result: Time's Up! -1 life (<3)")
            history.append(f"R{round_num}: Timeout")
        else:
            outcome = determine_outcome(player_move, bot_move)
            print_paw_preview(chosen_cat["name"], chosen_cat["paw_style"], player_move)
            print_paw_preview("Kitty Bot", "Silver-lilac paw", bot_move)

            if outcome == "win":
                player_score += POINTS_WIN
                wins += 1
                print(
                    f"  Result: You Win! {WIN_REASONS[(player_move, bot_move)]} "
                    f"(+{POINTS_WIN} pts)"
                )
                history.append(f"R{round_num}: Win")
                if wins == 2 and not celebrated_two_wins:
                    celebrated_two_wins = True
                    print_party_pop()
            elif outcome == "draw":
                player_score += POINTS_DRAW
                bot_score += POINTS_DRAW
                draws += 1
                print(
                    f"  Result: Purr-fect Draw! Both played {player_move.title()} "
                    f"(+{POINTS_DRAW} pts)"
                )
                history.append(f"R{round_num}: Draw")
            else:
                losses += 1
                lives = max(0, lives - 1)
                bot_score += POINTS_WIN
                print(
                    f"  Result: Kitty Bot Wins! {WIN_REASONS[(bot_move, player_move)]} "
                    f"(-1 life <3)"
                )
                history.append(f"R{round_num}: Loss")

        divider("*")
        round_num += 1

    return {
        "base_score": player_score,
        "bot_score": bot_score,
        "lives": lives,
        "wins": wins,
        "draws": draws,
        "losses": losses,
        "history": history,
        "music_on": music_on,
    }


def show_results(chosen_cat, results):
    life_bonus = results["lives"] * LIFE_BONUS
    final_score = results["base_score"] + life_bonus

    if results["wins"] > results["losses"]:
        winner_banner = f"* WINNER: Player ({chosen_cat['name']})! Purr-fect Match! *"
    elif results["losses"] > results["wins"]:
        winner_banner = "* WINNER: Kitty Bot! Better luck next paw! *"
    else:
        winner_banner = "* IT'S A TIE! Shared Catnip Crown! *"

    print()
    divider("=")
    print("               b o k u  -  RESULTS SCREEN")
    divider("=")
    if results["wins"] >= 2:
        print("  \\o/  *  PARTY POP CONFETTI! (2+ Wins!)  *  \\o/")
    print(f"  {winner_banner}")
    print()
    print(f"  Final Score : {final_score}")
    print(
        f"  Breakdown   : Base {results['base_score']} + Life Bonus +{life_bonus} "
        f"({results['lives']} lives x {LIFE_BONUS})"
    )
    print(f"  Won / 5     : {results['wins']} / {TOTAL_ROUNDS}")
    print(f"  Drawn / 5   : {results['draws']} / {TOTAL_ROUNDS}")
    print(f"  Lost / 5    : {results['losses']} / {TOTAL_ROUNDS}")
    print(f"  Lives Left  : [{format_hearts(results['lives'])}] ({results['lives']}/{MAX_LIVES})")
    print("  Round Recap : " + " | ".join(results["history"]))
    divider("=")

    print("\nWhat would you like to do next?")
    print("  [1] Play Again (same cat & speed)")
    print("  [2] Change Cat / Home")
    print("  [3] Quit")

    while True:
        choice = input("\nChoose 1, 2, or 3: ").strip()
        if choice in ("1", "2", "3"):
            return choice
        print("Please enter 1, 2, or 3.")


def main():
    while True:
        chosen_cat, timer_limit, music_on = welcome_and_setup()
        while True:
            results = play_match(chosen_cat, timer_limit, music_on)
            music_on = results["music_on"]
            next_action = show_results(chosen_cat, results)
            if next_action == "1":
                continue
            if next_action == "2":
                break
            print("\nThanks for playing boku! Bye-bye little paw! <3")
            return


if __name__ == "__main__":
    main()
