/**
 * ヴァーミン出現
 */
class VerminBattle extends Event {
    constructor(board) {
        super(board);
        this.title = "ヴァーミン出現!";
        this.message = "攻撃する武器のボタンをクリックしてください。";
    }

    /**
     * フェイズ実行
     */
    execute() {
        super.execute();
        this.board.target = this.board.vermins[this.board.rollDice()-1];
        this.board.target.hp = this.board.target.maxHp;
        this.board.clear();
        if (this.board.mobisel.canAttack() === true) {
            this.board.message = this.board.target.name + "が出現しました。攻撃する武器のボタンをクリックしてください。";
            this.board.lsWeapon = this._setEvent(this.board.mobisel, 0);
            this.board.rsWeapon = this._setEvent(this.board.mobisel, 1);
            this.board.laWeapon = this._setEvent(this.board.mobisel, 2);
            this.board.raWeapon = this._setEvent(this.board.mobisel, 3);
        } else {
            this.board.message = this.board.target.name + "が出現しました。";
            this.board.attackWeaponNo = -1;
            this.board.submit = () => {
                this.board.executeEvent(this.board.resultBattle);
            };
        }
    }

    /**
     * 戦闘実行
     * @param attackWeaponNo    武器番号 
     */
    _executeBattle(attackWeaponNo) {
        this.board.attackWeaponNo = attackWeaponNo;
        this.board.executeEvent(this.board.resultBattle);
    }

    _setEvent(mobisel, attackWeaponNo) {
        var weapon = mobisel.weapons[attackWeaponNo];
        if (weapon.canAttack()) {
            return () => {
                this._executeBattle(attackWeaponNo);
            }
        } else {
            return null;
        }
    }

}