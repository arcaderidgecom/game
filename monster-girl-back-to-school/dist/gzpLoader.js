function gzpLoader() {

  var progress = 0;
  var doneLoading = false;

  /* =========================
     INIT
  ==========================*/
  this._init = function () {


    var game = document.getElementById("theGame");
    if (game) game.style.display = "none";

    var loaderHTML = `
      <div id="gamiioLoader">
        <div class="loader-box">
          <div class="loader-logo">🎮</div>
          <div class="progress-wrapper">
            <div class="progress-bar" id="gamiioProgress"></div>
          </div>
          <div class="progress-text" id="gamiioText">Loading 0%</div>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML("afterbegin", loaderHTML);
    this._appendStyle();
  };


  /* =========================
     STYLE
  ==========================*/
  this._appendStyle = function () {

    var style = `
    <style>
    #gamiioLoader{
      position:fixed;
      top:0;
      left:0;
      width:100%;
      height:100%;
      background:linear-gradient(135deg,#141E30,#243B55);
      display:flex;
      align-items:center;
      justify-content:center;
      z-index:9999;
    }

    .loader-box{
      width:320px;
      padding:30px;
      background:rgba(255,255,255,0.08);
      backdrop-filter:blur(12px);
      border-radius:20px;
      text-align:center;
    }

    .loader-logo{
      font-size:28px;
      font-weight:bold;
      color:#fff;
      margin-bottom:20px;
      animation:glow 1.5s infinite alternate;
    }

    @keyframes glow{
      from{text-shadow:0 0 10px #00f2fe;}
      to{text-shadow:0 0 25px #4facfe;}
    }

    .progress-wrapper{
      width:100%;
      height:14px;
      background:rgba(255,255,255,0.2);
      border-radius:50px;
      overflow:hidden;
    }

    .progress-bar{
      width:0%;
      height:100%;
      background:linear-gradient(90deg,#00f2fe,#4facfe);
      transition:width 0.3s ease;
    }

    .progress-text{
      margin-top:12px;
      color:#fff;
      font-size:14px;
    }

    .fade-out{
      animation:fadeOut 0.6s forwards;
    }

    @keyframes fadeOut{
      to{opacity:0; visibility:hidden;}
    }
    </style>
    `;

    document.head.insertAdjacentHTML("beforeend", style);
  };


  /* =========================
     MAIN LOADING FUNCTION
  ==========================*/
  this.loadProcess = function (val) {

    if (doneLoading) return;

    progress = parseInt(val);

    var bar = document.getElementById("gamiioProgress");
    var text = document.getElementById("gamiioText");

    if (bar) bar.style.width = progress + "%";
    if (text) text.innerText = "Loading " + progress + "%";

    if (progress >= 100) {
      setTimeout(this._unload.bind(this), 400);
    }
  };


  /* =========================
     REQUIRED OLD FUNCTIONS
     (To prevent game crash)
  ==========================*/

  this.modify = function () { };
  this.enableMain = function () { };
  this.disableMain = function () { };
  this.disablePre = function () { };
  this.unload = function () { this._unload(); };


  /* =========================
     UNLOAD
  ==========================*/
  this._unload = function () {

    if (doneLoading) return;
    doneLoading = true;

    var loader = document.getElementById("gamiioLoader");
    var game = document.getElementById("theGame");

    if (loader) loader.classList.add("fade-out");

    setTimeout(function () {
      if (loader) loader.remove();
      if (game) game.style.display = "block";
    }, 600);
  };


  // AUTO INIT
  this._init();
}

var GZLOADER = new gzpLoader();