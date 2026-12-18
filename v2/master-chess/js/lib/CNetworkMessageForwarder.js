///////MESSAGE TYPE ARE ONLY STRING
////MSG FROM SERVER
var MSG_ROOM_IS_FULL = "room_is_full";
var MSG_GAME_FOUND = "game_found";
var MSG_SET_WINNER = "set_winner";
var MSG_REMATCH_PANEL = "rematch_panel";
var MSG_REMATCH_ANSWER_RESULTS = "rematch_answer_results";
var MSG_ENEMY_MOVES = "enemy_moves";


////MSG TO SERVER
var MSG_END_MATCH = "end_match";
var MSG_ACCEPT_REMATCH = "accept_rematch";
var MSG_DISCONNECTION = "disconnection";
var MSG_MOVE = "move";



function CNetworkMessageForwarder(){
    
    var _oThis;
    
    this._init = function(){
        
    };
      
    //////////////////// COMMUNICATION FROM SERVER /////////
    this.messageHandler = function(message){
        switch (message.type) {
            case MSG_ROOM_IS_FULL: _oThis._onFullRoom(message); break;
            case MSG_GAME_FOUND: _oThis._onGameFound(message); break;
            case MSG_SET_WINNER: _oThis._onSetWinner(message); break;
            case MSG_REMATCH_PANEL: _oThis._onRematchPanel(message); break;
            case MSG_REMATCH_ANSWER_RESULTS: _oThis._onRematchResults(message); break;
            case MSG_ENEMY_MOVES: _oThis._onEnemyMoves(message); break;
        }
    };
    
    this._onFullRoom = function(){
        g_oCTLMultiplayer.closeAllDialog();
        g_oCTLMultiplayer.showGeneralDialog(TEXT_ROOM_IS_FULL, "s_oNetworkManager.gotoLobby");
    };
    
    this._onGameFound = function(szMessage){
        s_oNetworkManager.gotoGameRoom(szMessage);
    };
    
    this._onSetWinner = function(szMessage){
        s_oGame.opponentLeftTheGame();
    };
    
    this._onRematchPanel = function(){
        s_oGame.showRematchQuestion();
    };

    this._onRematchResults = function(szMessage){
        var bAccepted = szMessage.getBoolean(0);
        if(bAccepted){
            s_oGame.onOpponentAcceptRematch();
        }else {
            s_oGame.onOpponentRefuseRematch();
        }
    };

    this._onEnemyMoves = function(szMessage){
        var szInfoMoves = szMessage.getString(0);
        var oData = JSON.parse(szInfoMoves);
        
        s_oGame.remoteMovePiece(oData[MSG_MOVE]);
    };

    
    _oThis = this;
    this._init();
};


