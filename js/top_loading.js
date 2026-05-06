/* ä÷êîñ{ëÃ */
$(function(){
	$(".top_bg01 img").css({"opacity":"0"});
	$(".top_chara01 img").css({"opacity":"0"});

	$(".top_block .bn_movie").css({"display":"none"});
	$(".top_block .bn_buynow").css({"display":"none"});
	$(".top_chara02 img").css({"display":"none"});
	$(".logo img").css({"display":"none"});
	$(".txt01 img").css({"display":"none"});
	$(".bn_buynow").css({"display":"none"});
	$(".bn_special").css({"display":"none"});
	$(".txt02 img").css({"display":"none"});


	$(document).ready(function() {
		$(".loading_icon").stop(false,true).animate({"opacity":"0"},400,"swing"
		,function(){
					
			$(".loading_cover").stop(false,true).animate({"opacity":"0"},400,"swing"
			,function(){
				
				$(".loading_cover").css({"display":"none"});

				$(".top_bg01 img").stop(false,true).animate({"opacity":"1"},800,"swing"
				,function(){
				
					$(".top_chara01 img").stop(false,true).animate({"opacity":"1"},400,"swing"
					,function(){
						$(".top_chara02 img").css({"display":"block"});
						$(".logo img").css({"display":"block"});
						$(".txt01 img").css({"display":"block"});
						$(".bn_buynow").css({"display":"block"});
						$(".bn_special").css({"display":"block"});
						$(".txt02 img").css({"display":"block"});
						$(".bn_movie").css({"display":"block"});
					}).animate({"opacity":"0"},2000,"swing");
					

				});
			
			});

		});		
	});

//easeOutCirc

		$(".bn_movie").hover(function(){
			$(this).find('.on-image').css({'display':'block','opacity':'1'});
		}, function() {
			$(this).find('.on-image').css('display','none');
		});

});
