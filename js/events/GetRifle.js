class GetRifle extends Reload {
    constructor(board) {
        super(board);
        this.title = "マガジン獲得";
        this.message = "未使用のマガジンを発見しました。";
        this.weaponNo = 3;
    }

    execute() {
        super.execute();
    }
}