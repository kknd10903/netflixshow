$(".btns>li").on("click", function(){
 $(this).addClass("active");
 $(this).siblings().removeClass("active");

 /*필터기능 - 함수(function) 안에서 선언한 변수 : 지역변수*/
 let a=$(this).attr('data-filter');
 $(".contents").isotope({filter:a});
});

$(".contents").isotope({
 itemSelector: '.box',
})

setTimeout(function(){
 $(".contents").isotope('layout');
},100)

$(".fancybox").fancybox();

//s_menu
$(".s_menu").hide();

$(".h_menu").on("click", function(){
$(".s_menu").stop().slideToggle();
});

$(window).on("resize", function(){
 let winWidth = $(window).width();
 if (winWidth > 1200) {
  $(".s_menu").removeAttr("style")
 }
});