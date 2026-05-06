
	var navi_html = '<ul>';

	navi_html += '<li><p><a href="index.html">TOP<span class="mk_right"><img src="images/list_mk_ar01.jpg"></span></a></p></li>';

	navi_html += '<li><p><a href="information.html"><img class="up" src="images/mk_up01.png">INFORMATION<span class="mk_right"><img src="images/list_mk_ar01.jpg"></span></a></p></li>';

	navi_html += '<li><p><a href="character.html">CHARACTER<span class="mk_right"><img src="images/list_mk_ar01.jpg"></span></a></p></li>';

	navi_html += '<li><p><a href="system.html">SYSTEM<span class="mk_right"><img src="images/list_mk_ar01.jpg"></span></a></p></li>';

	navi_html += '<li><p><a href="video.html">VIDEOS<span class="mk_right"><img src="images/list_mk_ar01.jpg"></span></a></p></li>';

	navi_html += '<li><p><a href="product.html">PRODUCTS<span class="mk_right"><img src="images/list_mk_ar01.jpg"></span></a></p></li>';

	navi_html += '<li><p><a href="http://usf4.nesica.net/sp/" target="_blank">ARCADE<span class="mk_right"><img src="images/list_mk_ar01.jpg"></span></a></p></li>';

	navi_html += '</ul><a class="btn_close" href="javascript:void(0);"><img src="images/navi_btn_close.jpg"></a>';

	document.write(navi_html);



$(document).ready(function(){
	var Speed = 200;
	
	$('#navi').css({'display':'none'});

	$('#btn_menu').click(function(){
		$('#navi').css({'display':'block'});
		$('#navi').animate({'right':'0px'},Speed,'swing');
	});

	$('.btn_close').click(function(){
		$('#navi').stop(false,true).animate({"right":"-320px"},Speed,"swing"
		,function(){
			$('#navi').css({'display':'none'});
		});
	});
});
