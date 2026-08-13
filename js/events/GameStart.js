/**
 * 開始フェイズ
 */
class GameStart extends Event {
    constructor(board) {
        super(board);
        this.title = "DDF:MOBISEL";
        this.message = "〇ボタンをクリックしてください。　　　制作:如月十五 メインルール作成：Michael";
    }

    /**
     * フェイズ実行
     */
    execute() {
        super.execute();
        this.board.mobisel = new Mobisel();
        this.board.tyrant = new Vermin("アシッドグレイ", 3, 15, 13, 15, 15, 13, 200, 1000);
        this.board.submit = () => {
            this.board.executeEvent(this.board.move);
        };
    }
}