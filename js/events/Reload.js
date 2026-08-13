class Reload extends Event{
    constructor(board) {
        super(board);
    }

    execute() {
        super.execute();
        var weapon = this.board.mobisel.weapons[this.weaponNo];
        weapon.ammo = weapon.maxAmmo;
    }
}