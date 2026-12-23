def seed_items():
    words = [
        "Apple", "Ball", "Cat", "Dog", "Elephant", "Fish", "Giraffe", "Hat",
        "Ice cream", "Jellyfish", "Kite", "Lion", "Moon", "Nest", "Orange",
        "Penguin", "Queen", "Rainbow", "Sun", "Tree", "Umbrella", "Violin",
        "Whale", "Xylophone", "Yellow", "Zebra",
    ]
    for position, (letter, word) in enumerate(zip("ABCDEFGHIJKLMNOPQRSTUVWXYZ", words), 1):
        yield "alphabet", position, f"{letter} {letter.lower()}", f"{letter} is for {word}.", f"Say {word} out loud. Can you find the letter {letter}?"

    names = ["One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"]
    for number, name in enumerate(names, 1):
        yield "numbers", number, str(number), f"{name} means {number}.", f"Count these stars: {'★ ' * number}"

    stories = [
        ("The Little Seed", "A seed grows into a flower.",
         "Mia planted a tiny seed. She gave it water and put it near the sun. "
         "One morning, a green leaf peeked out. Soon a yellow flower opened!"),
        ("The Friendly Cloud", "A cloud helps a thirsty garden.",
         "A little cloud floated over a dry garden. It let tiny raindrops fall. "
         "The plants lifted their leaves. The cloud smiled and drifted on."),
        ("Pip Finds a Friend", "A rabbit shares a picnic.",
         "Pip the rabbit packed three carrots. At the pond, he met a hungry duck. "
         "They shared the carrots and watched the ripples together."),
    ]
    for position, (title, prompt, body) in enumerate(stories, 1):
        yield "stories", position, title, prompt, body
