
MetaManager = function (canLog) {

  this.meta = {
    highscore: 0,
    data: {
      level: 1,
      playedonce: 0,
      darr1: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      darr2: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      darr3: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      darr4: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      darr5: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      darr6: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],

    },
  };

  this.defaultlb = "default";
  //this.coinLb = 'coins';

  if (canLog == true) {
    this.trace = console.log;
  } else {
    this.trace = function () { };
  }

  //this.sync();
};

MetaManager.prototype.sync = function () {

  if ("metadata" in gamezop.data) {
    if ("highscore" in gamezop.data.metadata) {
      this.meta.highscore = gamezop.data.metadata["highscore"];
    }

    if ("data" in gamezop.data.metadata) {
      this.meta.data = gamezop.data.metadata["data"];
      this.trace("Syncing to : ", gamezop.data.metadata["data"]);
      console.log("sync1", this.meta.data);
    }
  }
};

MetaManager.prototype.updateHighScore = function (newScore) {
  if (newScore > this.meta.highscore) this.meta.highscore = newScore;
};

MetaManager.prototype.setData = function (dat) {
  this.meta.data = dat;
};

MetaManager.prototype.dataExists = function () {
  if ("metadata" in gamezop.data && "data" in gamezop.data.metadata) {
    return true;
  } else {
    return false;
  }
};

MetaManager.prototype.localSetItem = function (key, item) {
  this.trace("SETTING ITEM");
  this.trace("KEY: ", key);
  this.trace("ITEM: ", item);

  this.meta.data[key] = item;
};

MetaManager.prototype.localGetItem = function (key) {
  this.trace("GETTING ITEM");
  this.trace("KEY: ", key);
  this.trace(this.meta.data[key]);

  return this.meta.data[key];
  //return window.localStorage.getItem(key);
};

var oMetaManager = null;
oMetaManager = new MetaManager(false);
