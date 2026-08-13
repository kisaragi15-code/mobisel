class EnchantTyrant extends Event {
    constructor(board) {
        super(board);
        this.title = "タイラント強化";
    }

    execute() {
        super.execute();
        var tyrant = this.board.tyrant;

        switch(this.board.rollDice()) {
            case 1:
                this.board.message = "白兵戦力が強化されました。";
                this._addDefencePower(tyrant, ELEMENT.MELEE);
                break;
            case 2:
                this.board.message = "連射防御力が強化されました。";
                this._addDefencePower(tyrant, ELEMENT.BARRAGE);
                break;
            case 3:
                this.board.message = "貫通防御力が強化されました。";
                this._addDefencePower(tyrant, ELEMENT.PIERCE);
                break;
            case 4:
                this.board.message = "電子戦力が強化されました。";
                this._addDefencePower(tyrant, ELEMENT.ELECTRIC);
                break;
            default:
                this.board.message = "攻撃力が強化されました。";
                tyrant.attackPower += 1;
        }
    }

    _addDefencePower(tyrant, element) {
        tyrant.defencePowers.set(element, tyrant.defencePowers.get(element) + 1);

    }
}