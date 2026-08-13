/**
 * 戦闘結果フェイズ
 */
class ResultBattle extends Event {
    constructor(board) {
        super(board);
    }
    
    /**
     * フェイズ実行
     */
    execute() {
        super.execute();
        var mobisel = board.mobisel;
        var weapon = this.board.attackWeaponNo >= 0 ? mobisel.weapons[this.board.attackWeaponNo] : null;
        var target = board.target;
        var damage = weapon !== null ? board.rollDices(3) + weapon.attackPower : 0;
        if (mobisel.fcsBreak === true) {
            damage -= 1;
        }
        var defencePower = weapon !== null ? target.defencePowers.get(weapon.element) : 99;
        var message = weapon !== null ? weapon.name + "で" + damage + "点のダメージを与えた." : "攻撃できない!";
        if (damage >= defencePower) {
            board.title = "勝利!";
            message += target.name+"に勝利した!" + target.getReward() + "DrPを獲得.";
            mobisel.drp += target.getReward();
            target.hp = target.hp - 1;
            if (target.maxHp > 1) {
                mobisel.position = 1;
            }
        } else {
            board.title = "敗北!";
            var damage = this._getDamage(weapon, target);
            if (mobisel.hasShield === true) {
                damage = Math.trunc(damage / 2);
                mobisel.hasShield = false;
            }
            message += target.name + "から" + damage + "のダメージを受けた.";
            mobisel.hp -= damage;
            if (target.maxHp > 1) {
                mobisel.position = mobisel.position - 1;
            }
        }
        if (weapon !== null && weapon.maxAmmo > -1) {
            weapon.ammo = weapon.ammo - 1;
        }
        board.message = message;
        board.submit = () => {
            this.board.executeEvent(this.board.end);
        };
    }

    _getDamage(weapon, target) {
        var attackPower = target.attackPower;
        if (weapon !== null && weapon.element === ELEMENT.MELEE) {
            return attackPower * 2;
        }

        return attackPower;
    }
}