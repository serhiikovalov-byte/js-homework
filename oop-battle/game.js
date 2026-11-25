class Character {
  #health;

  constructor(name, health, attackPower) {
    this.name = name;
    this.#health = health;
    this.attackPower = attackPower;
  }

  get health() {
    return this.#health;
  }

  takeDamage(amount) {
    this.#health = Math.max(0, this.#health - amount);
  }

  attack(target) {
    target.takeDamage(this.attackPower);
    console.log(`${this.name} атакує ${target.name} і завдає ${this.attackPower} шкоди!`);
    console.log(`Здоров'я ${target.name}: ${target.health} HP`);
  }

  isAlive() {
    return this.#health > 0;
  }

  showStatus() {
    console.log(`${this.name} — Здоров'я: ${this.#health} HP, Сила атаки: ${this.attackPower}`);
  }
}

class Player extends Character {
  constructor(name = "Герой", health = 100, attackPower = 20) {
    super(name, health, attackPower);
    this.inventory = ["меч", "щит", "зелье здоровья"];
  }
}

class Monster extends Character {
  constructor(name = "Гоблин", health = 80, attackPower = 15) {
    super(name, health, attackPower);
  }
}

const player = new Player("Герой");
const monster = new Monster("Гоблин");

console.log("Гра «Битва з монстром»");
player.showStatus();
monster.showStatus();
console.log(`Інвентар гравця: ${player.inventory.join(", ")}`);

let round = 1;

while (player.isAlive() && monster.isAlive()) {
  console.log(`\n=== Раунд ${round} ===`);

  player.attack(monster);

  if (!monster.isAlive()) {
    break;
  }

  monster.attack(player);
  round++;
}

console.log("\n-------------------------");

if (player.isAlive()) {
  console.log("🏆 Перемога!");
  console.log(`${player.name} переміг монстра!`);
} else {
  console.log("💀 Поразка!");
  console.log(`${monster.name} переміг героя... Спробуй ще раз!`);
}
