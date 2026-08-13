class Trap extends Event {
    constructor(board) {
        super(board);
        this.title = "トラップ！";
        this.message = "トラップが発動しました。";
    }

    execute() {
        super.execute();
        var mobisel = this.board.mobisel;
        switch(this.board.rollDice()) {
            case 1:
                this.board.message = "強力な電流で電子回路が故障しました。";
                mobisel.weapons[1].break = true;
                break;
            case 2:
                this.board.message = "カメラに簡単には取れないインクが付きました。";
                mobisel.weapons[0].break = true;
                break;
            case 3:
                this.board.message = "小規模の爆発で銃身が歪んだ可能性があります。";
                mobisel.weapons[3].break = true;
                break;
            case 4:
                this.board.message = "ニードルが射出されモバイセルの腱が壊れました。";
                mobisel.weapons[2].break = true;
                break;
            case 5:
                this.board.message = "細かい鉄粉の混じった砂嵐が発生します。";
                mobisel.raderBreak= true;
                break;
            default:
                this.board.message = "モバイセルに水が降りかかります。";
                mobisel.fcsBreak= true;
        }
    }
}