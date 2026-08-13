class TyrantBattle extends VerminBattle {
    constructor(board) {
        super(board);
        this.title = "タイラント出現";
        this.target = this.board.tyrant;
    }

    execute() {
        super.execute();
    }
}