class Bullet {
    constructor(x, y, vx, vy, owner, damage, color) {
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
        this.owner = owner;
        this.age = 0;
        this.damage = damage;
        this.color = color;
    }

    step() {
        this.x += this.vx * DT;
        this.y += this.vy * DT;
        this.age += 1;
    }

    alive() {
        const margin = 15;
        return (
            -margin <= this.x && this.x <= ARENA_SIZE + margin &&
            -margin <= this.y && this.y <= ARENA_SIZE + margin &&
            this.age < 180
        );
    }
}

class Ball {
    constructor(name, x, y, vx, vy, pattern) {
        this.name = name;
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
        this.hp = MAX_HP;
        this.color = COLORS[name];
        this.pattern = pattern;
        this.cooldown = 0;
        this.alive = true;
    }

    stepPhysics() {
        if (!this.alive) return;
        this.x += this.vx * DT;
        this.y += this.vy * DT;

        if (this.x - BALL_RADIUS < 0) { this.x = BALL_RADIUS; this.vx *= -1; }
        if (this.x + BALL_RADIUS > ARENA_SIZE) { this.x = ARENA_SIZE - BALL_RADIUS; this.vx *= -1; }
        if (this.y - BALL_RADIUS < 0) { this.y = BALL_RADIUS; this.vy *= -1; }
        if (this.y + BALL_RADIUS > ARENA_SIZE) { this.y = ARENA_SIZE - BALL_RADIUS; this.vy *= -1; }
    }

    takeDamage(dmg) {
        this.hp -= dmg;
        if (this.hp <= 0) {
            this.hp = 0;
            this.alive = false;
        }
    }
}