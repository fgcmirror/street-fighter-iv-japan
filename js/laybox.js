idName = "laybox";
//idStyleWidth = 100 + "%";
posTop = 0;
objPosW = 0;

function getClientSize(){
	if (window.innerWidth-20) {
		cw = window.innerWidth;
	} else if (document.documentElement && document.documentElement.clientWidth != 0) {
		cw = document.documentElement.clientWidth;
	} else if (document.body) {
		cw = document.body.clientWidth;
	}
	if (window.innerHeight) {
		ch = window.innerHeight;
	} else if (document.documentElement && document.documentElement.clientHeight != 0) {
		ch = document.documentElement.clientHeight;
	} else if (document.body) {
		ch = document.body.clientHeight;
	}
	idElement = document.getElementById(idName);
	idElement.style.position = "absolute";
	idElement.style.top = posTop + "px";
	idElement.style.left = objPosW + "px";
	idElement.style.width = cw + "px";
	idElement.style.height = ch + "px";
	idElement.style.zIndex = 1;
}
function layBoxLayer(v) {
	if(v == 1){
		document.getElementById(idName).style.visibility = "visible";
	}else{
		document.getElementById(idName).style.visibility = "hidden";
	}
}

function est_lay () {
	document.write('<object classid="clsid:D27CDB6E-AE6D-11cf-96B8-444553540000" codebase="http://download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=6,0,29,0" width="1600" height="1450">\n');
	document.write('<param name="movie" value="base_lay.swf">\n');
	document.write('<param name="quality" value="high"><param name="wmode" value="transparent">\n');
	document.write('<embed src="base_lay.swf" quality="high" pluginspage="http://www.macromedia.com/go/getflashplayer" type="application/x-shockwave-flash" width="1600" height="1450" wmode="transparent"></embed>\n');
	document.write('</object>\n');
}

function jsInContents(){
	document.write("<div id='laybox'>");
	document.write("<script type='text/javascript'>est_lay();</script>");
	document.write("</div>");
	layBoxLayer(1);
}



function showLAYER(idName){ 

  if(document.getElementById) //NN6,Mozilla,IE5—p
    document.getElementById(idName).style.visibility
                                           = 'visible' 
    
  else if(document.all)       //IE4—p
    document.all(idName).style.visibility   = 'visible' 
    
  else if(document.layers)    //NN4—p
    document.layers[idName].visibility     = 'visible' 

}


window.onresize = getClientSize;
window.onload = getClientSize;