/**
 * イベント選択フェイズ
 */
class SelectEvent extends Event {
    constructor(board) {
        super(board);
    }

    /**
     * フェイズ実行
     */
    execute() {
        super.execute();
        if (this.board.mobisel.position <= 0) {
            this.board.executeEvent(this.board.baseCamp);
        } else if (this.board.mobisel.position >= 20) {
            this.board.executeEvent(this.board.tyrantBattle);
        } else {
            this.board.executeEvent(this._selectEvent());
        }
    }

    _selectEvent() {
        var rollValue = this.board.rollDices(3);

        switch (rollValue) {
            case 3:
                return this.board.heroAppears;
                break;
            case 4:
                return this.board.valuables;
                break;
            case 5:
                return this.board.getMissile;
                break;
            case 6:
                return this.board.getShield;
                break;
            case 7:
                return this.board.getAMR;
                break;
            case 8:
                return this.board.getRifle;
                break;
            case 9:
                 return this.board.safePoint;
                 break;
            case 10:
            case 11:
                return this.board.trap;
                break;
            case 12:
            case 13:
            case 14:
            case 15:
                return this.board.verminBattle;
                break;
            case 16:
            case 17:
                return this.board.enchantTyrant;
                break;
            default:
                return this.board.regenerateTyrant;

        }
        /**
        return this.board.safePoint;
        */
    }
}