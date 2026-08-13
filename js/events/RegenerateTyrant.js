class RegenerateTyrant extends Event {
    constructor(board) {
        super(board);
        this.title = "タイラント回復";
        this.message = "タイラントへのダメージが修理されました。";
    }

    execute() {
        super.execute();
        if (this.board.tyrant.hp < this.board.tyrant.maxHp) {
            this.board.tyrant.hp++;
        } 
    }
}