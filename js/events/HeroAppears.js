class HeroAppears extends Event {
    constructor(board) {
        super(board);
        this.title = "英雄の出現";
        this.message = "他のモバイルセルパイロットがタイラントにダメージを与えました。";
    }

    execute() {
        super.execute();
        this.board.tyrant.hp = this.board.tyrant.hp - 1;
    }
}