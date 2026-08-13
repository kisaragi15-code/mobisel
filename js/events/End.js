/**
 * 終了判定フェイズ
 */
class End extends Event {
    constructor(board) {
        super(board);
    }

    /**
     * フェイズ実行
     */
    execute() {
        super.execute();
        if (this.board.tyrant.hp <= 0) {
            this.board.title = "勝利!";
            this.board.message = "あなたはタイラントに勝利しました!　　　END.";
            this.board.submit = () => {
                this.board.executeEvent(this.board.gameStart);
            };
        } else if (this.board.mobisel.hp <= 0 || this.board.mobisel.drp <= -100) {
            this.board.title = "敗北!";
            this.board.message = "あなたは敗北しました!　　　END.";
            this.board.submit = () => {
                this.board.executeEvent(this.board.gameStart);
            };
        } else {
            this.board.executeEvent(this.board.move);
        }
    }
}