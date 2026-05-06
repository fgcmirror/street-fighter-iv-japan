//プラグイン
(function($) {
$.fn.boxSlider = function(options){

	var THIS = this;
	var timer;
	var slideSpeed = 700;
	var currentNo = 0;
	var slideNo = THIS.find('.slide_box').children('li').size();
	var slideWidth = THIS.width();
	var screenWidth = THIS.width() * slideNo;
	var w_ratio = 1 / slideNo * 100;

	var slidePos = [];

	for ( var i = 0; i < slideNo; ++i ) {
		slidePos[i] = slideWidth * i;
	}

	var screen = THIS.find('.slide_box');
	var menu = THIS.find('.slide_menu a');
	var item = THIS.find('.slide_screen').children('li');

	var defaults = {
		mode : 1,
		interval : 3500
	};

	var setting = $.extend( defaults, options );

	function switchBox(no){	
		var targetNo = no;

		if(targetNo >= slideNo){targetNo = 0;}
		if(targetNo < 0){targetNo = slideNo - 1;}
		
		
		var prev_not = THIS.find('.slide_btn .slide_prev').children('.not').size();
		var next_not = THIS.find('.slide_btn .slide_next').children('.not').size();



		if(targetNo == 0 && prev_not == 0){
			THIS.find('.slide_btn .slide_prev').append('<img class="not" src="images/renew_usf4/slide_prev_not.jpg" width="35">');
		}

		if(targetNo == 0){
			THIS.find('.slide_btn .slide_prev a').css({display:"none"});
		}else{
			THIS.find('.slide_btn .slide_prev .not').remove();
			THIS.find('.slide_btn .slide_prev a').css({display:"block"});
		}


		if(targetNo == slideNo - 1 && next_not == 0){
			THIS.find('.slide_btn .slide_next').append('<img class="not" src="images/renew_usf4/slide_next_not.jpg" width="35">');
		}

		if(targetNo == slideNo - 1){
			THIS.find('.slide_btn .slide_next a').css({display:"none"});
		}else{
			THIS.find('.slide_btn .slide_next .not').remove();
			THIS.find('.slide_btn .slide_next a').css({display:"block"});
		}



		var targetPos = slidePos[targetNo] * (-1);
		screen.stop().animate({left:targetPos},{duration:slideSpeed,easing:'swing'});

		currentNo = targetNo;

		menu.removeClass("current");
		menu.eq(currentNo).addClass("current");

		//----------------test-----------------
		//console.log("targetNo:" + targetNo);
	}

	function startTimer(){
		timer = setInterval(function(){switchBox(currentNo + 1);},setting.interval);
		//----------------test-----------------
		//console.log("start:" + setting.interval);
	}

	function stopTimer(){
		clearInterval(timer);
		//----------------test-----------------
		//console.log("stop:" + setting.interval);
	}

	screen.css({width:screenWidth});
	THIS.find('.slide_menu li').css({width:w_ratio + "%"});



	menu.removeClass("current");
	menu.eq(currentNo).addClass("current");

	menu.click(function(){
		var n = menu.index(this);
		switchBox(n);
	});

	THIS.find('.slide_btn .slide_next a').click(function(){switchBox(currentNo + 1);});
	THIS.find('.slide_btn .slide_prev a').click(function(){switchBox(currentNo - 1);});	

	if(setting.mode == 1){
		THIS.hover(stopTimer,startTimer);		
		startTimer();
	}

	switchBox(0);

	//----------------test-----------------
	//console.log("mode:" + setting.mode);

	return(THIS);
};
//$.fn.boxSlider
})(jQuery);
//終了 プラグイン



$(function(){
	$('.slide_block').boxSlider({mode:0});
});

