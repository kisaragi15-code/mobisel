class SafePoint extends Event {
    constructor(board) {
        super(board);
        this.title = "セーフポイント発見";
        this.message = "安全に休憩できる場所を発見しました。故障した装備を修理します。";
    }

    execute() {
        super.execute();
        this.board.mobisel.repair();
    }
}