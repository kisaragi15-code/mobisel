/**
 * モバイセル(PC)情報
 */
class Mobisel {

    constructor() {
        this.maxHp = 20;
        this.hp = 20;
        this.weapons = [
            new Weapon("対物ライフル", ELEMENT.PIERCE, 0, 2, 1),
            new Weapon("ミサイルランチャー", ELEMENT.ELECTRIC, 0, 1, 1),
            new Weapon("白兵武器", ELEMENT.MELEE, 0, -1, 1),
            new Weapon("マシンガン", ELEMENT.BARRAGE, 0, 3, 1)
        ];
        this.drp = 0;
        this.fcsBreak = false;
        this.raderBreak = false;
        this.position = 0;
        this.hasShield = false;
    }

    maintenance() {
        this.hp = this.maxHp;
        this.weapons.forEach((weapon) => {
            weapon.ammo = weapon.maxAmmo;
        });
        this.position = 0;
        this.repair();
    }

    repair() {
        this.fcsBreak = false;
        this.raderBreak = false;
        this.weapons.forEach((weapon) => {
            weapon.break = false;
        });
    }

    canAttack() {
        for(var i = 0; i < this.weapons.length; i++) {
            var weapon = this.weapons[i];
            if (weapon.canAttack() === true) {
                return true;
            }
        }
        return false;
    }
}