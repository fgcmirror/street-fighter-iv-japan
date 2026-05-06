var fadeTime01 = 2250;
var fadeTime02 = 2500;
var fadeTime03 = 2750;
var delayTime = 200;
var autoFlg = true;
var timer;

/* フェード処理 */
function fadeImage(){
	if($(".fade01").css("display") != "block"){
		$(".fade01").fadeIn(fadeTime01);
	}else{
		$(".fade01").fadeOut(fadeTime01);
	}

	if($(".fade02").css("display") != "block"){
		$(".fade02").fadeIn(fadeTime02);
	}else{
		$(".fade02").fadeOut(fadeTime02);
	}

	if($(".fade03").css("display") != "block"){
		$(".fade03").fadeIn(fadeTime03);
	}else{
		$(".fade03").fadeOut(fadeTime03);
	}
}

/* 関数本体 */
$(function(){
	$(".fade01").css("display","none");
	$(".fade02").css("display","none");
	$(".fade03").css("display","none");
	if (autoFlg){timer = setInterval("fadeImage()",delayTime);}
});
