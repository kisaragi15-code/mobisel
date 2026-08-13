class BaseCamp extends Event{
    constructor(board){
        super(board);
        this.title = "帰還";
        this.message = "西部開発推進部に帰還しました。メンテナンスのため100DrPを支払います。";
    }

    execute() {
        super.execute();
        this.board.submit = () => {
            var mobisel = this.board.mobisel;
            mobisel.drp = mobisel.drp - 100;
            mobisel.maintenance();
            if (mobisel.drp <= -100) {
                this.board.executeEvent(this.board.end);
            } else {
                this.board.executeEvent(this.board.enchantWeapon);
            }
        };

    }
}