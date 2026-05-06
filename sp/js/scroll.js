$(function(){

	$(".sub_menu a").click(function(){
		var a_id = $(this).attr("href");
		var a_pos = $(a_id).offset().top;
		$("html,body").animate({scrollTop:a_pos-50},{duration:1000,easing:'swing'});
		return false;
	});

	$("a.scroll").click(function(){
		var a_id = $(this).attr("href");
		var a_pos = $(a_id).offset().top;
		$("html,body").animate({scrollTop:a_pos-50},{duration:1000,easing:'swing'});
		return false;
	});


	//ÉyÅ[ÉWè„ïîÇ÷ñﬂÇÈ
	$(".btn_top").click(function(){
		$("html,body").animate({scrollTop:0},{duration:1000,easing:'swing'});
		return false;
	});

});

