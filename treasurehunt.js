// Treasure Hunt Game - Simple Beginner Version
let playerName = "Player";
let coins = 10;
let health = 100;
let score = 0;
let hasKey = false;
let room = 1;
let alive = true;
let win = false;

console.log("===== TREASURE HUNT START =====");
console.log("Player:", playerName);
console.log("Starting Coins:", coins);
console.log("Starting Health:", health);
console.log("Starting Score:", score);

while (room <= 6) {
    console.log(" ");
    console.log("----- Entering Room:", room, "-----");

    if (room == 1) {
        console.log("Room 1: You find a small treasure box.");
        console.log("You get +10 coins.");
        coins += 10;
        score += 10;
    }

    if (room == 2) {
        console.log("Room 2: A hidden trap hits you!");
        console.log("You lose 25 health.");
        health -= 25;
        score += 5;
        if (health <= 0) {
            alive = false;
        }
    }

    if (room == 3) {
        console.log("Room 3: A merchant appears.");
        console.log("Healing cost is 5 coins.");
        if (coins >= 5) {
            console.log("You buy healing. +20 health.");
            coins -= 5;
            health += 20;
        } else {
            console.log("Not enough coins to buy healing.");
        }
    }

    if (room == 4) {
        console.log("Room 4: You see a golden key on the ground.");
        console.log("You pick up the key.");
        hasKey = true;
        score += 15;
    }

    if (room == 5) {
        console.log("Room 5: A big locked door blocks your path.");
        if (hasKey == true) {
            console.log("You use the key and open the door.");
            score += 20;
        } else {
            console.log("You don't have the key. Door stays locked.");
            console.log("You lose 30 health while trying.");
            health -= 30;
        }
        if (health <= 0) {
            alive = false;
        }
    }

    if (room == 6) {
        console.log("Room 6: Final Treasure Chamber.");
        if (health > 0 && coins >= 10) {
            console.log("You claim the ultimate treasure!");
            score += 50;
            win = true;
        } else {
            console.log("You cannot claim the treasure.");
        }
    }

    if (!alive) {
        console.log("You died in Room", room);
        break;
    }

    room++;
}

console.log(" ");
console.log("===== TREASURE HUNT — GAME SUMMARY =====");
console.log("Player Name:", playerName);
console.log("Final Coins:", coins);
console.log("Final Health:", health);
console.log("Final Score:", score);
console.log("Has Key:", hasKey);

if (alive && win) {
    console.log("Status: WIN");
} else {
    console.log("Status: LOSE");
}

console.log("===== GAME OVER =====");
