// JavaScript Document
function thisMovie(movieName) {
    if (navigator.appName.indexOf("Microsoft") != -1) {
        return window[movieName];
    }
    else {
        return document[movieName];
    }
}
//「fromJavaScript」の「setMessage」を実行する関数
function callASFunction(num){
	
	if (num == 1){
		movie_name="flv/trailer01.flv";
		movie_title="SUPER Special Trailer 1 （RYU vs. KEN）";
	}
	if (num == 2){
		movie_name="flv/trailer02.flv";
		movie_title="SUPER Promotion Trailer 1";
	}
	if (num == 3){
		movie_name="flv/newmode_pv.flv";
		movie_title="SUPER NEW MODE Trailer";
	}
	if (num == 4){
		movie_name="flv/pv1127.flv";
		movie_title="SUPER Promotion Trailer 2";
	}
	if (num == 5){
		movie_name="flv/pv0108.flv";
		movie_title="SUPER NEW FEATURES Trailer";
	}
	if (num == 6){
		movie_name="flv/msanime.flv";
		movie_title="SUPER “GONZO” ANIMATION Trailer（Xbox 360版限定）";
	}
	if (num == 7){
		movie_name="flv/order.flv";
		movie_title="SUPER Promotion Trailer 3";
	}
	if (num == 8){
		movie_name="flv/0212.flv";
		movie_title="SUPER Special Trailer 2 （CHUN-LI＆CAMMY vs. JURI）";
	}
	if (num == 9){
		movie_name="flv/218pv3.flv";
		movie_title="SUPER Promotion Trailer 4";
	}
	if (num == 10){
		movie_name="flv/hakanpv04.flv";
		movie_title="SUPER Promotion Trailer 5";
	}
	if (num == 11){
		movie_name="flv/sf324.flv";
		movie_title="SUPER Special Trailer 3　(IBUKI＆GUY＆CODY)";
	}
	if (num == 12){
		movie_name="flv/ssf4_shop.flv";
		movie_title="SUPER Promotion Trailer 6";
	}
	if (num == 13){
		movie_name="flv/all_character.flv";
		movie_title="SUPER Promotion Trailer 7";
	}
	if (num == 14){
		movie_name="flv/tournament_mode.flv";
		movie_title="SUPER TOURNAMENT Trailer ";
	}
	if (num == 15){
		movie_name="flv/yun_yang.flv";
		movie_title="SUPER ARCADE Trailer 1";
	}
	if (num == 16){
		movie_name="flv/cos4th.flv";
		movie_title="SUPER NEW COSTUME Trailer";
	}
	if (num == 17){
		movie_name="flv/arcade2.flv";
		movie_title="SUPER ARCADE Trailer 2";
	}
	if (num == 18){
		movie_name="flv/ae_captivate.flv";
		movie_title="SUPER ARCADE Trailer 3";
	}
	if (num == 19){
		movie_name="flv/ver2012.flv";
		movie_title="SUPER ARCADE Trailer Ver.2012";
	}
	thisMovie("fromJavaScript").setMessage(movie_name);
	thisMovie("fromJavaScript").setTitle(movie_title);
	<!--thisMovie("fromJavaScript").setPic(movie_pic); -->
	window.scrollTo(0,140);
}