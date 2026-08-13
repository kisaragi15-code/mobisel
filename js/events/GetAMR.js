class GetAMR extends Reload {
    constructor(board) {
        super(board);
        this.title = "対物ライフル弾獲得";
        this.message = "未使用の対ブルライフル弾を発見しました。";
        this.weaponNo = 0;
    }

    execute() {
        super.execute();
    }
}