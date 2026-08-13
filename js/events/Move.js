/**
 * 移動フェイズ
 */
class Move extends Event {
    constructor(board) {
        super(board);
        this.title = "移動フェイズ";
        this.message = "進む（▶）か戻る（◀◀）かを選択してください。";

    }

    /**
     * フェイズ実行
     */
    execute() {
        super.execute();
        this.board.clear();
        this.board.target = this.board.tyrant;
        this.board.forward = () => {
            this._executeForward();
        };
        this.board.backward = () => {
            this._executeBackward();
        };
    }

    /**
     * 進む実行
     */
    _executeForward() {
        this.board.mobisel.position = this.board.mobisel.position + 1;
        this.board.executeEvent(this.board.selectEvent);
    }

    /**
     * 戻る実行
     */
    _executeBackward() {
        this.board.mobisel.position -= this.board.rollDice();
        this.board.executeEvent(this.board.selectEvent);
    }
}