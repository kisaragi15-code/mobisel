/**
 * 武器情報
 */
class Weapon {
    constructor (name, element, attackPower, ammo, level) {
        this.name = name;
        this.element = element;
        this.attackPower = attackPower;
        this.maxAmmo = ammo;
        this.ammo = ammo;
        this.level = level;
        this.break = false;
        this.isEnchantAmmo = false;
    }

    /**
     * 弾薬を持っているかどうか
     * @returns true:持っている、false:持っていない
     */
    hasAmmo() {
        return this.maxAmmo <= -1 || this.ammo > 0;
    }

    canAttack() {
        return this.hasAmmo() === true && this.break === false;
    }
}