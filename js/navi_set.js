var navi_html = '<li id="btn01"><p><a href="index.html"><img src="images/renew_usf4/navi_btn_top_off.png" alt="TOP" /></a></p><img class="fire" src="images/renew_usf4/fire.gif" /></li>';

//navi_html += '<li id="btn02"><p><a href="information.html"><img src="images/renew_usf4/navi_btn_info_off.png" alt="INFOMATION" /><span class="mk_new"><img src="images/renew_usf4/navi_mk_new.png" /></span></a></p><img class="fire" src="images/renew_usf4/fire.gif" /></li>';

navi_html += '<li id="btn03"><p><a href="character.html"><img src="images/renew_usf4/navi_btn_chara_off.png" alt="CHARACTER" /><span class="mk_new"><img src="images/renew_usf4/navi_mk_new.png" /></span></a></p><img class="fire" src="images/renew_usf4/fire.gif" /></li>';

navi_html += '<li id="btn04"><p><a href="system.html"><img src="images/renew_usf4/navi_btn_sys_off.png" alt="SYSTEM" /><span class="mk_new"><img src="images/renew_usf4/navi_mk_new.png" /></span></a></p><img class="fire" src="images/renew_usf4/fire.gif" /></li>';

navi_html += '<li id="btn05"><p><a href="video.html"><img src="images/renew_usf4/navi_btn_vde_off.png" alt="VIDEO" /><span class="mk_new"><img src="images/renew_usf4/navi_mk_new.png" /></span></a></p><img class="fire" src="images/renew_usf4/fire.gif" /></li>';

navi_html += '<li id="btn06"><p><a href="product.html"><img src="images/renew_usf4/navi_btn_pro_off.png" alt="PRODUCTS" /><span class="mk_new"><img src="images/renew_usf4/navi_mk_new.png" /></span></a></p><img class="fire" src="images/renew_usf4/fire.gif" /></li>';

navi_html += '<li id="btn08"><p><a href="http://usf4.nesica.net/" target="_blank"><img src="images/renew_usf4/navi_btn_arc_off.png" alt="ARCADE" /><span class="mk_new"><img src="images/renew_usf4/navi_mk_new.png" /></span></a></p></li>';

document.write(navi_html);



/* ä÷êîñ{ëÃ */
$(document).ready(function(){
/*
	$('#navi li a').hover(function(){
		$(this).parent("p").next(".fire").css({"display":"block"});
	}, function() {
		$(this).parent("p").next(".fire").css({"display":"none"});
	});
*/

	$('#navi li a img').hover(function(){
		$(this).parent("a").parent("p").next(".fire").css({"display":"block"});
	}, function() {
		$(this).parent("a").parent("p").next(".fire").css({"display":"none"});
	});

});


