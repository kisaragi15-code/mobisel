class GetShield extends Event {
    constructor(board) {
        super(board);
        this.title = "シールド獲得";
        this.message = "盾として使用できそうな装甲を発見しました。";
    }

    execute() {
        super.execute();
        this.board.mobisel.hasShield = true;
    }
}