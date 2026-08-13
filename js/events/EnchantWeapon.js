class EnchantWeapon extends Event{
    constructor(board) {
        super(board);
        this.title = "武装強化";
        this.message = "強化する武装をクリックしてください。強化しない場合は、○ボタンをクリックしてください。";
    }

    execute() {
        super.execute();
        var mobisel = this.board.mobisel;
        this.board.lsWeapon = this._setEvent(mobisel, 0);
        this.board.rsWeapon = this._setEvent(mobisel, 1);
        this.board.laWeapon = this._setEvent(mobisel, 2);
        this.board.raWeapon = this._setEvent(mobisel, 3);
    }

    _executeEnchantWeapon(mobisel, weaponNo) {
        var weapon = mobisel.weapons[weaponNo];
        if (weapon.isEnchantAmmo === true || weapon.maxAmmo == -1) {
            mobisel.drp = mobisel.drp - (weapon.level * 100);
            weapon.level = weapon.level + 1;
            weapon.attackPower = weapon.attackPower + 1;
            this.board.executeEvent(this.board.enchantWeapon);
        } else {
            this.board.attackWeaponNo = weaponNo;
            this.board.executeEvent(this.board.selectEnchant);
        }
    }

    _setEvent(mobisel, weaponNo) {
        var weapon = mobisel.weapons[weaponNo];
        if (mobisel.drp >= weapon.level * 100) {
            return () => {
                this._executeEnchantWeapon(mobisel, weaponNo)
            };
        } else {
            return null;
        }
    }
}