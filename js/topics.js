var idName = ["sketchbox1"];
var idStyleWidth = 100;
var posTop = 5;
var objPosW;
var p = 0;
var dNum = 100;

function jsInContents () {
	for (i = 0; i < idName.length; i++) {
		n = document.getElementById (idName[i]);
		n.style.position = "absolute";
		n.style.top = posTop + "px";
		n.style.visibility = "hidden";
		getClientSize ();
		n.style.left = objPosW + "px";
	}
	//default visible setting
	sketchBoxLayer (1);
}

function sketchBoxLayer (v, n) {
	if (arguments[0] != 0) {
		visibleSet (arguments[0] - 1);
		window.scrollTo (0,n);
	} else {
		visibleSet (dNum);
	}
}

function visibleSet (m) {
	for (i = 0; i < idName.length; i++) {
		n = document.getElementById (idName[i]);
		if (i == arguments[0]) {
			p = arguments[0] + 1;
			n.style.visibility = "visible";
			getClientSize ();
			continue;
		} else if (i == dNum) {
			p = 0;
			n.style.visibility = "hidden";
		}
		n.style.visibility = "hidden";
	}
}

function getClientSize (v) {
	if (window.innerWidth) {
		cw = window.innerWidth - 20;
	} else if (document.documentElement && document.documentElement.clientWidth != 0) {
		cw = document.documentElement.clientWidth;

	} else if (document.body) {
		cw = document.body.clientWidth;
	}
	objPosW = (cw - idStyleWidth) / 2;
	if (p > 0) {
		n = document.getElementById (idName[p - 1]);
		n.style.left = 0 + "px";
		n.style.width = idStyleWidth + "%";
	}
}

function addOnloadEvent (fnc) {
	if (typeof window.addEventListener != "undefined") {
		window.addEventListener ("load",fnc,false);
	} else if (typeof window.attachEvent != "undefined") {
		window.attachEvent ("onload",fnc);
	} else {
		if (window.onload != null) {
			var oldOnload = window.onload;
			window.onload = function (e) {
				oldOnload (e);
				window[fnc] ();
			};
		} else {
			window.onload = fnc;
		}
	}
}

window.onresize = getClientSize;

addOnloadEvent (getClientSize);