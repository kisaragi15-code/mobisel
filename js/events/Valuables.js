class Valuables extends Event{
    constructor(board) {
        super(board);
        this.title = "換金アイテム発見";
        this.message = "崩壊前の貴重な文化財を発見しました。";
    }

    execute() {
        super.execute();
        var valuables = this.board.rollDices(3) * 10;
        this.board.message = this.message + valuables + "DrP.";
        this.board.mobisel.drp =+ valuables;
    }
}