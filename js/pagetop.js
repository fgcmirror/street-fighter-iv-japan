/*-------------------------------------
  gotop
-------------------------------------*/
$.easing.quart = function (x, t, b, c, d) {
    return -c * ((t=t/d-1)*t*t*t - 1) + b;
};
 
$(document).ready(function() {
	$("#pagetop").hide();

	 //スクロールされたら	
	$(window).scroll(function () {
		if ($(this).scrollTop() > 200) {
			$('#pagetop').fadeIn();
		} else {
			$('#pagetop').fadeOut();
		}
	});

	 //トップに戻るをクリックしたら	
	$('#pagetop a').click(function () {
		$('body,html').animate({
			scrollTop: 0
		}, 1000, 'quart');
		return false;
	});

	 //サブメニューをクリックしたら	
	$(".sub_menu a").click(function(){
		var a_id = $(this).attr("href");
		var a_pos = $(a_id).offset().top;
		$("html,body").animate({scrollTop:a_pos-50},{duration:1000,easing:'swing'});
		return false;
	});
});

