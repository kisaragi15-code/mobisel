class Event {
    constructor(board) {
        this.board = board;
    }

    execute() {
        this.board.title = this.title;
        this.board.message = this.message;
        this.board.submit = () => {
            this.board.executeEvent(this.board.end);
        };
    }
}