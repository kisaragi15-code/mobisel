/**
 * ヴァーミン(敵)情報
 */
class Vermin {
    constructor(name, hp, attackPower, melee, barrage, pierce, electric, damegeReward, destoryReward) {
        this.name = name;
        this.maxHp = hp;
        this.hp = hp;
        this.attackPower = attackPower;
        this.defencePowers = new Map();
        this.defencePowers.set(ELEMENT.MELEE, melee);
        this.defencePowers.set(ELEMENT.BARRAGE, barrage);
        this.defencePowers.set(ELEMENT.PIERCE, pierce);
        this.defencePowers.set(ELEMENT.ELECTRIC, electric);
        this.damegeReward = damegeReward;
        this.destoryReward = destoryReward;
    }

    /**
     * 報奨金取得
     * @returns 報奨金
     */
    getReward() {
        return this.hp <= 1 ? this.destoryReward : this.damegeReward;
    }
}