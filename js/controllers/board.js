
/**
 * ゲームボードコントローラー
 */
class Board {
    /**
     * コンストラクタ
     */
    constructor() {
        // ゲームデータ
        this.maxPosition = 20;
        this.mobisel = new Mobisel();
        this.tyrant = new Vermin("アシッドグレイ", 3, 15, 13, 15, 15, 13, 200, 1000);
        this.vermins = [
            new Vermin("アフィード", 1, 5, 11, 10, 14, 8, 0, 25),
            new Vermin("ティック", 1, 6, 12, 11, 14, 8, 0, 40),
            new Vermin("ミュッケ", 1, 8, 14, 12, 14, 8, 0, 60),
            new Vermin("ザジー", 1, 6, 11, 14, 14, 8, 0, 50),
            new Vermin("レディバグ", 1, 8, 12, 14, 11, 8, 0, 60),
            new Vermin("トリロバイト", 1, 8, 12, 14, 10, 12, 0, 60)
        ];

        // イベント
        this.gameStart = new GameStart(this);
        this.move = new Move(this);
        this.selectEvent = new SelectEvent(this);
        this.heroAppears = new HeroAppears(this);
        this.valuables = new Valuables(this);
        this.getMissile = new GetMissile(this);
        this.getShield = new GetShield(this);
        this.getAMR = new GetAMR(this);
        this.getRifle = new GetRifle(this);
        this.safePoint = new SafePoint(this);
        this.trap = new Trap(this);
        this.verminBattle = new VerminBattle(this);
        this.tyrantBattle = new TyrantBattle(this);
        this.resultBattle = new ResultBattle(this);
        this.enchantTyrant = new EnchantTyrant(this);
        this.regenerateTyrant = new RegenerateTyrant(this);
        this.baseCamp = new BaseCamp(this);
        this.enchantWeapon = new EnchantWeapon(this);
        this.selectEnchant = new SelectEnchant(this);
        this.end = new End(this);

        // 操作対象
        this.target = this.tyrant;
        this.event = null;
        this.title = ""
        this.message = "";
        this.attackWeaponNo = null;
        this.lsWeapon = null;
        this.rsWeapon = null;
        this.laWeapon = null;
        this.raWeapon = null;
        this.submit = null;
        this.backward = null;
        this.forward = null;
    }

    /**
     * イベント実行
     * @param {*} event 
     */
    executeEvent(event) {
        this.event = event;
        this.clear();
        this.event.execute();
        this.refresh();
    }

    /**
     * ゲームボードの各種設定を初期化する
     */
    clear() {
        this.lsWeapon = null;
        this.rsWeapon = null;
        this.laWeapon = null;
        this.raWeapon = null;
        this.submit = null;
        this.backward = null;
        this.forward = null;
        $("#backwardButton").html("◀◀");
        $("#forwardButton").html("▶");
    }

    /**
     * ゲームボードを再表示する
     */
    refresh() {
        this._refreshPosition(this.mobisel);
        this._refreshPclInfo(this.mobisel);
        this._refreshMessage(this.title, this.message);
        this._refreshEnemyInfo(this.target);
        this._refreshButton("lsWeapon", this.lsWeapon, !this.mobisel.weapons[0].hasAmmo());
        this._refreshButton("rsWeapon", this.rsWeapon, !this.mobisel.weapons[1].hasAmmo());
        this._refreshButton("laWeapon", this.laWeapon, !this.mobisel.weapons[2].hasAmmo());
        this._refreshButton("raWeapon", this.raWeapon, !this.mobisel.weapons[3].hasAmmo());
        this._refreshButton("submit", this.submit, false);
        this._refreshButton("backward", this.backward, false);
        this._refreshButton("forward", this.forward, false);
    }

    /**
     * メッセージを再表示する
     * @param title     タイトルに表示する文字列
     * @param message   メッセージ欄に表示する文字列
     */
    _refreshMessage(title, message) {
        $("#title").text(title);
        $("#message").text(message);
    }

    _refreshPosition(mobisel) {
        $("#position").text("深度:" + this._getResorce(this.maxPosition, mobisel.position));
    }

    /**
     * PC情報を再表示する
     * @param mobisel   PC情報 
     */
    _refreshPclInfo(mobisel) {
        var info = "モバイセル<br>";
        info += "HP:<br>" + this._getResorce(mobisel.maxHp, mobisel.hp, 10) + "<br><br>";
        info += "FCS:" + this._getStatus(mobisel.fcsBreak) + "　";
        info += "レーダー:" + this._getStatus(mobisel.raderBreak) + "<br>";
        info += "シールド:" + this._getHas(mobisel.hasShield) + "<br><br>";
        info += "所持金:" + mobisel.drp;

        $("#pcInfo").html(info);
        this._refreshWeapon("ls", mobisel.weapons[0]);
        this._refreshWeapon("rs", mobisel.weapons[1]);
        this._refreshWeapon("la", mobisel.weapons[2]);
        this._refreshWeapon("ra", mobisel.weapons[3]);
    }

    /**
     * 武器情報を再表示する
     * @param id        武器情報を表示するタグのID
     * @param weapon    武器情報
     */
    _refreshWeapon(id, weapon) {
        var info = "";
        info += "LV:" + weapon.level + "　";
        info += "攻撃力:" + weapon.attackPower + "　";
        info += "状態:" + this._getStatus(weapon.break) + "<br>";
        info += "弾薬:<br>" + this._getAmmo(weapon);
        $("#"+id+"WeaponInfo").html(info);
        $("#"+id+"WeaponButton").text(weapon.name);
    }

    /**
     * 敵情報を再表示する
     * @param target    敵情報 
     */
    _refreshEnemyInfo(target) {
        var info = target.name + "<br>";
        info += "報奨金:" + this._getReward(target) + " 　";
        info += "攻撃力:" + target.attackPower + "<br>";
        info += "防御力:<br>" + this._getDefencesPower(target) + "<br>";
        info += "HP:<br>" + this._getResorce(target.maxHp, target.hp);
        $("#enemyInfo").html(info);
    }

    /**
     * ボタンを再表示する
     * @param id            再表示対象のボタンID
     * @param executeClick  クリック時に実行する処理 
     * @param disabled      強制的にdisabledにするかどうか
     */
    _refreshButton(id, executeClick, disabled) {
        var disabled = executeClick === null || disabled == true ? true : false;
        $("#" + id + "Button").prop("disabled", disabled);
        if (executeClick !== null) {
            $("#" + id + "Button").off("click");
            $("#" + id + "Button").on("click", executeClick);
        }
    }

    /**
     * 弾薬数取得
     * @param weapon    武器 
     * @returns         弾薬数を表す文字列
     */
    _getAmmo(weapon) {
        return this._getResorce(weapon.maxAmmo, weapon.ammo);
    }

    /**
     * 報奨金取得
     * @param vermin    敵情報 
     * @returns         報奨金
     */
    _getReward(vermin) {
        return vermin.getReward();
    }

    /**
     * 敵の防御力を取得する
     * @param vermin    敵情報
     * @returns         防御力を表す文字列
     */
    _getDefencesPower(vermin) {
        var info = "";
        info += "　" + ELEMENT.MELEE + ":" + vermin.defencePowers.get(ELEMENT.MELEE) + "<br>";
        info += "　" + ELEMENT.BARRAGE + ":" + vermin.defencePowers.get(ELEMENT.BARRAGE) + "<br>";
        info += "　" + ELEMENT.PIERCE + ":" + vermin.defencePowers.get(ELEMENT.PIERCE) + "<br>";
        info += "　" + ELEMENT.ELECTRIC + ":" + vermin.defencePowers.get(ELEMENT.ELECTRIC);

        return info;
    }

    /**
     * 装備の状態を取得する
     * @param status    状態 
     * @returns         装備の状態を表す文字列
     */
    _getStatus(status) {
        if (status === true) {
            return "<span class=\"warn\">故障</span>";
        }
        return "正常";
    }

    _getHas(has) {
        if (has === true) {
            return "あり";
        }
        return "なし";
    }

    /**
     * リソース形式の情報を取得する
     * @param max       最大値
     * @param current   現在値
     * @param lineBreak 改行
     * @returns         リソース形式に変換した文字列
     */
    _getResorce(max, current, lineBreak) {
        if (max < 0) {
            return "---";
        }

        var result = "　";
        for (var i = 1; i <= max; i++) {
            if (current >= i) {
                result = result + "●";
            } else {
                result = result + "〇";
            }

            if (i == lineBreak) {
                result += "<br>　";
            } else if (i % 5 == 0) {
                result += "  ";
            }
        }

        return result;
    }

    /**
     * サイコロを振る
     * @returns サイコロを振った結果 
     */
    rollDice() {
        return Math.floor( Math.random() * 6 ) + 1;
    }

    rollDices(num) {
        var rollValue = 0;
        for (var i = 0; i < num; i++) {
            rollValue += this.rollDice();
        }

        console.log("rollDices:" + num + ", " +rollValue);
        return rollValue;
    }

}