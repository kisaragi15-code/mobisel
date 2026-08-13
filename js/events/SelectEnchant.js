class SelectEnchant extends Event {
    constructor(board) {
        super(board);
        this.title = "武装強化";
        this.message = "強化する内容を選んでください。";

    }

    execute() {
        super.execute();
        this.board.clear();
        $("#backwardButton").html("弾数強化");
        $("#forwardButton").html("攻撃力強化");
        var mobisel = this.board.mobisel;
        var weapon = mobisel.weapons[this.board.attackWeaponNo];
        this.board.backward = () => {
            mobisel.drp = mobisel.drp - (weapon.level * 100);
            weapon.level = weapon.level + 1;
            weapon.maxAmmo = weapon.maxAmmo + 1;
            weapon.ammo = weapon.maxAmmo;
            weapon.isEnchantAmmo = true;
            this.board.executeEvent(this.board.enchantWeapon);
        };
        this.board.forward = () => {
            mobisel.drp = mobisel.drp - (weapon.level * 100);
            weapon.level = weapon.level + 1;
            weapon.attackPower = weapon.attackPower + 1;
            this.board.executeEvent(this.board.enchantWeapon);
        }
    }
}