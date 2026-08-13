class GetMissile extends Reload {
    constructor(board) {
        super(board);
        this.title = "ミサイルランチャー獲得";
        this.message = "未使用のミサイルランチャーを発見しました。";
        this.weaponNo = 1;
    }

    execute() {
        super.execute();
    }
}