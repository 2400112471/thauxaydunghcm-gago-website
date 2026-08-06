var timeOut_modalCart;
var viewout = true;
var check_show_modal = true;
var add_item_show_modalCart = function(id,quantity) {
	if( check_show_modal ) {
		check_show_modal = false;
		timeOut_modalCart = setTimeout(function(){ 
			check_show_modal = true;
		}, 1000);
		var params = {
			type: 'POST',
			url: '/cart/add.js',
			async: true,
			data: 'quantity=' + quantity + '&id=' + id,
			dataType: 'json',
			success: function(line_item) {
				getCartModal();					
			},
			error: function(XMLHttpRequest, textStatus) {
				alert('Sản phẩm bạn vừa mua đã vượt quá tồn kho');
			}
		};
		$.ajax(params);
	}
}
var plusQuantity = function() {
	if ( $('input[name="quantity"]').val() != undefined ) {
		var currentVal = parseInt($('input[name="quantity"]').val());
		if (!isNaN(currentVal)) {
			$('input[name="quantity"]').val(currentVal + 1);
		} else {
			$('input[name="quantity"]').val(1);
		}
	}
}
var minusQuantity = function() {
	if ( $('input[name="quantity"]').val() != undefined ) {
		var currentVal = parseInt($('input[name="quantity"]').val());
		if (!isNaN(currentVal) && currentVal > 1) {
			$('input[name="quantity"]').val(currentVal - 1);
		}
	}
}
function getCartModal(){
	var car = null;
	$.getJSON('/cart.js', function(cart, textStatus) {
		if(cart){
			jQuery('.count-holder .count').html(cart.item_count);
			if(cart.item_count == 0){				
				$('#cart-view').html('<div class="mini-cart_empty-state"><svg width="65" height="65" viewBox="0 0 81 70"><g transform="translate(0 2)" stroke-width="4" stroke="#333333" fill="none" fill-rule="evenodd"><circle stroke-linecap="square" cx="34" cy="60" r="6"></circle><circle stroke-linecap="square" cx="67" cy="60" r="6"></circle><path d="M22.9360352 15h54.8070373l-4.3391876 30H30.3387146L19.6676025 0H.99560547"></path></g></svg><p class="m-0">Hiện chưa có sản phẩm</p></div>');
			}
			else{			
				$('#cart-view').html('');
			}
			$.each(cart.items,function(i,item){
				clone_item(item,i);
			});
			$('#total-view-cart').html(Haravan.formatMoney(cart.total_price, formatMoney));
		}
		else{
			$('#cart-view').html('<div class="mini-cart_empty-state"><svg width="65" height="65" viewBox="0 0 81 70"><g transform="translate(0 2)" stroke-width="4" stroke="#333333" fill="none" fill-rule="evenodd"><circle stroke-linecap="square" cx="34" cy="60" r="6"></circle><circle stroke-linecap="square" cx="67" cy="60" r="6"></circle><path d="M22.9360352 15h54.8070373l-4.3391876 30H30.3387146L19.6676025 0H.99560547"></path></g></svg><p class="m-0">Hiện chưa có sản phẩm</p></div>');
		}
	});
	if($('#site-header .navigation-header').hasClass('hSticky')){
		setTimeout(function(){
			$('.wrap-cart').addClass('show-action');
			$('body').addClass('locked-scroll');
			$('#site-header .navigation-header').addClass('hSticky').addClass('hSticky-down').addClass('hSticky-up');
		},300);
	}
	else{
		$('.wrap-cart').addClass('show-action');
		$('body').addClass('locked-scroll');
		jQuery('html, body').animate({
			scrollTop: 0			
		}, 600);
	}
}
function clone_item(product,i){
	var item_product = $('#clone-item-cart').find('.list-item');
	if ( product.image == null ) {
		item_product.find('img').attr('src','//theme.hstatic.net/1000406564/1000622245/14/no_image.jpg?v=1').attr('alt', product.title);
	} 
	else {
		item_product.find('img').attr('src',Haravan.resizeImage(product.image,'small')).attr('alt', product.title);
	}
	item_product.find('a:not(.remove-cart)').attr('href', product.url).attr('title', product.title);
	item_product.find('.pro-title-view').html(product.title);
	item_product.find('.pro-quantity-view').html(product.quantity);
	item_product.find('.pro-price-view').html(Haravan.formatMoney(product.price,formatMoney));
	item_product.find('.remove-cart').html("<a href='javascript:void(0);' onclick='deleteCart(" + (i+1) + ")' ><i class='fa fa-times'></i></a>");
	var title = '';
	if(product.variant_options.indexOf('Default Title') == -1){
		$.each(product.variant_options,function(i,v){
			title = title + v + ' / ';
		});
		title = title + '@@';
		title = title.replace(' / @@','')
		item_product.find('.variant').html(title);
	}
	else {
		item_product.find('.variant').html('');
	}
	item_product.clone().removeClass('d-none').prependTo('#cart-view');
}
function deleteCart(line){
	var params = {
		type: 'POST',
		url: '/cart/change.js',
		data: 'quantity=0&line=' + line,
		dataType: 'json',
		success: function(cart) {
			getCartModal();
		},
		error: function(XMLHttpRequest, textStatus) {
			Haravan.onError(XMLHttpRequest, textStatus);
		}
	};
	$.ajax(params);
}
function boxAccount(type){
	$('#account-popover .popover-panel').addClass('invisible');
	$('#account-popover .popover-panel').removeClass('is-selected');
	$('#account-popover .popover-panel#' + type ).removeClass('invisible');
	var newheight = $('#account-popover .popover-panel#' + type ).addClass('is-selected').height();
	if($('.popover-panel').hasClass('is-selected')){
		$('.popover-panel_list').css("height", newheight);
	}
};
function fixHeightProduct(data_parent, data_target, data_image) {
	var box_height = 0;
	var box_image = 0;
	var boxtarget = data_parent + ' ' + data_target;
	var boximg = data_parent + ' ' + data_target + ' ' + data_image;
	$(boximg).css('height', 'auto');
	$($(boxtarget)).css('height', 'auto');
	$($(boxtarget)).removeClass('fixheight');
	$($(boxtarget)).each(function() {
		if ($(this).find(data_image+' .lazyloaded').height() > box_image) {
			box_image = $(this).find($(data_image)).height();
		}
	});
	if (box_image > 0) {
		$(boximg).height(box_image);
	}
	$($(boxtarget)).each(function() {
		if ($(this).height() > box_height) {
			box_height = $(this).height();
		}
	});
	$($(boxtarget)).addClass('fixheight');
	if (box_height > 0) {
		$($(boxtarget)).height(box_height);
	}
	try {
		fixheightcallback();
	} catch (ex) {}
}
document.addEventListener('lazyloaded', function(e){
	fixHeightProduct('.wrapper-collection-1 .content-product-list', '.product-resize', '.image-resize');
	if(jQuery(window).width() > 991) {
		$(window).resize(function() {
			fixHeightProduct('.wrapper-collection-1 .content-product-list', '.product-resize', '.image-resize');
		});
	}
	fixHeightProduct('.wrapper-collection-2', '.product-resize', '.image-resize');
	if(jQuery(window).width() > 991) {
		$(window).resize(function() {
			fixHeightProduct('.wrapper-collection-2', '.product-resize', '.image-resize');
		});
	}
	fixHeightProduct('.wrapper-list-collection .product-list-filter', '.product-resize', '.image-resize');
	if(jQuery(window).width() > 991) {
		$(window).resize(function() {
			fixHeightProduct('.wrapper-list-collection .product-list-filter', '.product-resize', '.image-resize');
		});
	}
	fixHeightProduct('.wrapbox-content-page .search-list-results', '.product-resize', '.image-resize');
	if(jQuery(window).width() > 991) {
		$(window).resize(function() {
			fixHeightProduct('.wrapbox-content-page .search-list-results', '.product-resize', '.image-resize');
		});
	}

	fixHeightProduct('.listProduct-row', '.product-resize', '.image-resize');
	if(jQuery(window).width() > 991) {
		$(window).resize(function() {
			fixHeightProduct('.listProduct-row', '.product-resize', '.image-resize');
		});
	}
	fixHeightProduct('.listSevices', '.service-item', '.service-item__img');
	if(jQuery(window).width() > 991) {
		$(window).resize(function() {
			fixHeightProduct('.listSevices', '.service-item', '.service-item__img');
		});
	}
});
$(document).ready(function(){
	if ($(window).width() < 768) {
		$(document).on("click",'.main-footer .js-footer-block-title', function(){
			$(this).toggleClass('active').parent().find('.footer-block_content').stop().slideToggle('medium');
		});
	}
	if(template.indexOf('product') > -1){
		$('.js-backto-page-history').click(function(){
			window.history.back();
		});
		if($('.product-tab').length > 0) {
			$('.product-tab-title').on('click', function() {
				if ($(this).parent().hasClass('opened')) {
					$(this).parent().removeClass('opened');
					$(this).parent().first().find('.product-tab-description').slideUp();
				}
				else {
					$('.product-tab-description').slideUp();
					$('.product-tab').removeClass('opened');
					$(this).parent().addClass('opened');
					$(this).parent().first().find('.product-tab-description').slideDown();
				}
			});
		}
	}

	if(template.indexOf('collection') > -1){
		$('.filter-group-subtitle').on('click', function(){	
			$(this).toggleClass('group-layered');
			$(this).parent().find('.filter-group-content').slideToggle('medium');
		});
		$('.js-collection-options-filter').click(function(e){
			if ($(window).width() < 992){
				$('body').addClass('open-filter');
			}
			$('.js-sortby-title').parent().removeClass('open-sort');
		});
		$(document).on("click", "body.open-filter .site-overlay, .filter-close", function(){
			$('body').removeClass("open-filter");
		});
		jQuery('.js-sortby-title').click(function(){
			$(this).parent().toggleClass('open-sort');
		});
	}
	// MENU SIDEBAR
	$('.plus-nClick1').click(function(e){
		e.preventDefault();
		$(this).parents('.level0').toggleClass('opened');
		$(this).parents('.level0').children('ul').slideToggle(200);
	});
	$('.plus-nClick2').click(function(e){
		e.preventDefault();
		$(this).parents('.level1').toggleClass('opened');
		$(this).parents('.level1').children('ul').slideToggle(200);
	});
	$('.plus-nClick3').click(function(e){
		e.preventDefault();
		$(this).parents('.level2').toggleClass('opened');
		$(this).parents('.level2').children('ul').slideToggle(200);
	});
	$('.js-sidebox-title').click(function(){
		$(this).toggleClass('active').next().slideToggle('medium');
		if($(window).width() < 991) {
			$(this).find('.htitle').toggleClass('show-border');
		}
	});
	/* menu mobile*/
	$('.sub-child li a').click(function(e){
		if ($(this).find('i').length){
			e.preventDefault();
			var menu_child_id = $(this).parent().data('menu-root');
			$('.sub-child').addClass('mm-subopened');
			$('#' + menu_child_id).addClass('mm-opened');
		} 
	})
	$('.menuList-sub li:first-child a').click(function(){
		$(this).parents('.menuList-sub').removeClass('mm-opened');
		$('.menuList-sub').removeClass('mm-subopened');
	})
	$('.menuList-sub li.level-2 a').click(function(e){
		if ($(this).find('i').length){
			e.preventDefault();
			var menu_sub_id = $(this).parent().data('menu-root');
			$('li.level-2').addClass('mm-subopened');
			$('#' + menu_sub_id).addClass('mm-sub');
		} 
	});
	$('.menuList-sub li:first-child a').click(function(){
		$(this).parents('.menuList-sub').removeClass('mm-sub');
		$('.menuList-sub').removeClass('mm-subopened');
	});
	$(document).on("click",".menuList-sub li.level-3 a",function(e){
		if ($(this).find('i').length){
			e.preventDefault();
			var menu_subnav_id = $(this).parent().data('menu-root');
			$('li.level-3').addClass('mm-open-3');
			$('#' +  menu_subnav_id).addClass('mm-sub-3');
		} 
	});
	$(document).on("click",".menuList-sub li:first-child a",function(e){
		$(this).parents('.menuList-sub').removeClass('mm-sub-3');
		$('.menuList-sub').removeClass('mm-open-3');
	});
	/* scroll menu top*/
	var resizeTimer = false,
			resizeWindow = $(window).prop("innerWidth");
	var parentHeight = $('.main-header').outerHeight();
	var $header = $('.navigation-header');
	var offset_sticky_header = $header.outerHeight() + 100;
	var offset_sticky_down = 0;
	$('.main-header').css('min-height', parentHeight);
	$(window).on("resize", function() {
		if(resizeTimer){
			clearTimeout(resizeTimer)
		}
		resizeTimer = setTimeout(function() {
			var newWidth = $(window).prop("innerWidth");
			if (resizeWindow != newWidth) {
				$header.removeClass('hSticky-up').removeClass('hSticky-down').removeClass('hSticky');
				$('.main-header').css('min-height','');
				parentHeight = $('.main-header').outerHeight();
				$('.main-header').css('min-height', parentHeight);
				resizeWindow = newWidth 
			}
		},200);
	});
	setTimeout(function() {
		$header.removeClass('hSticky-up').removeClass('hSticky-down').removeClass('hSticky');
		$('.main-header').css('min-height','');
		parentHeight = $('.main-header').outerHeight();
		$('.main-header').css('min-height', parentHeight);
		jQuery(window).scroll(function() {	
			/* scroll header */
			if(jQuery(window).scrollTop() > offset_sticky_header && jQuery(window).scrollTop() > offset_sticky_down) {	
				if(jQuery(window).width() > 991){		
					$('body').removeClass('locked-scroll');
					$('.header-action').removeClass('show-action');
				}
				$header.addClass('hSticky');	
				if(jQuery(window).scrollTop() > offset_sticky_header + 150){
					$header.removeClass('hSticky-up').addClass('hSticky-down');	
					$('body').removeClass('scroll-body-up');
				}
			} 
			else {
				if(jQuery(window).scrollTop() > offset_sticky_header + 150 && (jQuery(window).scrollTop() - 150) + jQuery(window).height()  < $(document).height()) {
					$header.addClass('hSticky-up');	
					$('body').addClass('scroll-body-up');
				}
			}
			if (jQuery(window).scrollTop() <= offset_sticky_down && jQuery(window).scrollTop() <= offset_sticky_header ) {
				$header.removeClass('hSticky-up').removeClass('hSticky-down').removeClass('hSticky');
				$('body').removeClass('scroll-body-up');
			}
			offset_sticky_down = jQuery(window).scrollTop();
		});	
	}, 300);
	/* on click action icon header*/
	$('.header-action-toggle').click(function(e){
		e.preventDefault();		
		if($(this).parents('.header-action').hasClass('show-action')){
			$('body').removeClass('locked-scroll');
			$(this).parents('.header-action').removeClass('show-action');
		}
		else{
			$('.header-action').removeClass('show-action');
			$('body').addClass('locked-scroll');
			$(this).parents('.header-action').addClass('show-action');		
		}		
	});
	$('body').on('click', '#site-overlay', function(e){
		$('body').removeClass('locked-scroll');
		$('.header-action').removeClass('show-action');
	});
	/* click box account*/
	$('body').on('click', '.link-accented', function(e){
		e.preventDefault();
		boxAccount($(this).attr('aria-controls'));
	});
	$('#account-popover .form-group input').blur(function(){
		var valInput = $(this).val();
		if(valInput == '') {
			$(this).removeClass('is-filled');
		} else {
			$(this).addClass('is-filled');
		}
	});
	/* addthis-sharing */
	if ($('.addThis_listSharing').length > 0){
		$('.addThis_iconContact,.addThis_listSharing .addThis_close').on('click', function(e){
			if($('.addThis_listSharing').hasClass('active')){
				$('.addThis_listSharing').removeClass('active');
				$('.addThis_listSharing').fadeOut(150);					
			}
			else{		
				$('.addThis_listSharing').fadeIn(100);
				$('.addThis_listSharing').addClass('active');
			}
		});
		$('.listSharing_overlay').on('click', function(e){
			$('.addThis_listSharing').removeClass('active');
			$('.addThis_listSharing').fadeOut(150);				
		})
		$('.body-popupform form.contact-form').submit(function(e){
			var self = $(this);
			if($(this)[0].checkValidity() == true){
				e.preventDefault();
				grecaptcha.ready(function() {
					grecaptcha.execute('6LdD18MUAAAAAHqKl3Avv8W-tREL6LangePxQLM-', {action: 'submit'}).then(function(token) {
						self.find('input[name="g-recaptcha-response"]').val(token);
						$.ajax({
							type: 'POST',
							url:'/contact',
							data: $('.body-popupform form.contact-form').serialize(),			 
							success:function(data){		
								$('.modal-contactform.fade.show').modal('hide');
								setTimeout(function(){ 				
									$('.modal-succesform').modal('show');					
									setTimeout(function(){	
										$('.modal-succesform.fade.show').modal('hide');							
									}, 5000);
								},300);
							},				
						})
					}); 
				});
			}
		});
		$(".modal-succesform").on('hidden.bs.modal', function(){
			location.reload();
		});
	}
	if ($(window).width() < 768 && $('.layoutProduct_scroll').length > 0 ) {
		var curScrollTop = 0;
		$(window).scroll(function(){	
			var scrollTop = $(window).scrollTop();
			if(scrollTop > curScrollTop  && scrollTop > 200 ) {
				$('.layoutProduct_scroll').removeClass('scroll-down').addClass('scroll-up');
			}
			else {
				if (scrollTop > 200 && scrollTop + $(window).height() + 150 < $(document).height()) {
					$('.layoutProduct_scroll').removeClass('scroll-up').addClass('scroll-down');	
				}
			}
			if(scrollTop < curScrollTop  && scrollTop < 200 ) {
				$('.layoutProduct_scroll').removeClass('scroll-up').removeClass('scroll-down');
			}
			curScrollTop = scrollTop;
		});
	}	
	/* submit form login*/
	$('#header-login-panel form#customer_login').submit(function(e) { 
		var self = $(this);
		if($(this)[0].checkValidity() == true){
			e.preventDefault();
			grecaptcha.ready(function() {
				grecaptcha.execute('6LdD18MUAAAAAHqKl3Avv8W-tREL6LangePxQLM-', {action: 'submit'}).then(function(token) {
					self.find('input[name="g-recaptcha-response"]').val(token);
					self.unbind('submit').submit();
				}); 
			});
		}
	});
	$('#header-recover-panel form').submit(function(e) { 
		var self = $(this);
		if($(this)[0].checkValidity() == true){
			e.preventDefault();
			grecaptcha.ready(function() {
				grecaptcha.execute('6LdD18MUAAAAAHqKl3Avv8W-tREL6LangePxQLM-', {action: 'submit'}).then(function(token) {
					self.find('input[name="g-recaptcha-response"]').val(token);
					self.unbind('submit').submit();
				}); 
			});
		}
	});
});
/* search header*/
$('.ultimate-search').submit(function(e) {
	e.preventDefault();
	var q = $(this).find('input[name=q]').val();
	if(q.indexOf('script') > -1 || q.indexOf('>') > -1){
		alert('Từ khóa của bạn có chứa mã độc hại ! Vui lòng nhập lại key word khác');
		$(this).find('input[name=q]').val('');
	}else{
		var q_follow = 'product';
		var query = encodeURIComponent(q);
		if( !q ) {
			window.location = '/search?type='+ q_follow +'&q=';
			return;
		}	
		else {
			window.location = '/search?type=' + q_follow +'&q=' + query;
			return;
		}
	}
});
var $input = $('.ultimate-search input[type="text"]');
$input.bind('keyup change paste propertychange', function() {
	var key = $(this).val(),
			$parent = $(this).parents('.wpo-wrapper-search'),
			$results = $(this).parents('.wpo-wrapper-search').find('.smart-search-wrapper');
	if(key.indexOf('script') > -1 || key.indexOf('>') > -1){
		alert('Từ khóa của bạn có chứa mã độc hại ! Vui lòng nhập lại key word khác');
		$('.ultimate-search input[type="text"]').val('');
	}
	else{
		if(key.length > 0 ){
			$('.ultimate-search input[type="text"]').val($(this).val());
			$(this).attr('data-history', key);
			var q_follow = 'product',
					str = '';
			str = '/search?type=product&q='+ key + '&view=ultimate-product';
			$.ajax({
				url: str,
				type: 'GET',
				async: true,
				success: function(data){
					$results.find('.resultsContent').html(data);
				}
			})
			$(".search-bar-mobile .ultimate-search").addClass("expanded");
			$results.fadeIn();	
		}
		else{
			$('.ultimate-search input[type="text"]').val($(this).val());
			$(".search-bar-mobile .ultimate-search").removeClass("expanded");
			$results.fadeOut();
		}
	}
});
$('body').click(function(evt) {
	var target = evt.target;
	if (target.id !== 'ajaxSearchResults' && target.id !== 'inputSearchAuto') {
		$("#ajaxSearchResults").hide();
	}
	if (target.id !== 'ajaxSearchResults-mb' && target.id !== 'inputSearchAuto-mb') {
		$("#ajaxSearchResults-mb").hide();
	}
	if (target.id !== 'ajaxSearchResults-dk' && target.id !== 'inputSearchAuto-dk') {
		$("#ajaxSearchResults-dk").hide();
	}
});
$('body').on('click', '.ultimate-search input[type="text"]', function() {
	if ($(this).is(":focus")) {
		if ($(this).val() != '') {
			$(".ajaxSearchResults").show();
		}
	} else {}
});
$('body').on('click', '.ultimate-search .search-close', function(e) {
	e.preventDefault();
	$(".ajaxSearchResults").hide();
	$(".ultimate-search").removeClass("expanded");
	$(".ultimate-search").find('input[name=q]').val('');
});
$('body').on('click', '.search-bar-mobile .ultimate-search input[type="text"]', function() {
	$('.header-action').removeClass('show-action');
	$('body').removeClass('locked-scroll');
});

var HRT = {
	init: function(){
		var that= this;
		that.initViews();
	},
	initViews: function(){
		var that= this;
		if(window.template == 'index' || window.template == 'index.header-template-3' || window.template == 'index.header-template-2' || window.template == 'index.header-template-1'){
			that.Index.init();
			window.addEventListener('scroll', HRT.Index.reveal);
		}
		if(window.template == 'product' || window.template == 'product.style-01' || window.template == 'product.style-02' || window.template == 'product.style-03'){
			that.Product.init();
		}
		if(window.template == 'page.about-03'){
			that.PageAbout.init();
		}
		if(window.template == 'article'){
			that.Article.init();
		}
	}
}


HRT.Index = {
	init: function(){
		var that = this;
		that.sliderBanner();
		that.scrollDown();
		that.contactFormSubmitIndex();
		that.countNumber();
	},
	sliderBanner: function(){
		$('#slider-home-banner').owlCarousel({
			loop:true,
			margin:0,
			nav:true,
			navSpeed:500,
			autoplay: false,
			lazyLoad:true,
			touchDrag: true,
			items:1,
			navText:['<svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 407.436 407.436" style="enable-background:new 0 0 407.436 407.436;" xml:space="preserve"><polygon points="315.869,21.178 294.621,0 91.566,203.718 294.621,407.436 315.869,386.258 133.924,203.718 "></polygon></svg>','<svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 407.436 407.436" style="enable-background:new 0 0 407.436 407.436;" xml:space="preserve"><polygon points="112.814,0 91.566,21.178 273.512,203.718 91.566,386.258 112.814,407.436 315.869,203.718 "></polygon></svg>'],
			responsive:{
				0:{
					items:1,
					nav: false
				},
				768:{
					items:1,
					nav: true
				}
			},
			onChanged: function (event) {
				setTimeout(function(){
					$('#slider-home-banner').find('.owl-nav button').each(function(index) {
						$(this).attr('aria-label', index + 1);
					});
				}, 400);
			}
		})
	},
	scrollDown: function(){
		$('.scroll-downs').on('click', function (e) {
			if (this.hash !== '') {
				e.preventDefault();
				const hash = this.hash;
				$('html, body')
					.animate({
					scrollTop: $(hash).offset().top
				},800);
			}
		});
	},
	contactFormSubmitIndex: function(){
		$('.contact-left form.contact-form').submit(function(e){
			var self = $(this);
			if($(this)[0].checkValidity() == true ){
				e.preventDefault();		
				grecaptcha.ready(function() {
					grecaptcha.execute('6LdD18MUAAAAAHqKl3Avv8W-tREL6LangePxQLM-', {action: 'submit'}).then(function(token) {
						self.find('input[name="g-recaptcha-response"]').val(token);
						self.unbind('submit').submit();
					});
				});
			}
		});
	},
	reveal: function (){
		var reveals = document.querySelectorAll('.reveal');
		for(var i = 0; i < reveals.length; i++){
			var windowheight = window.innerHeight;
			var revealtop = reveals[i].getBoundingClientRect().top;
			var revealpoint = 150;
			if(revealtop < windowheight - revealpoint){
				reveals[i].classList.add('fadeInUp');
			}
		}
	},
	countNumber: function(){
		var viewedTextCounter = false;
		function isScrolledIntoView(elem) {	
			var docViewTop = $(window).scrollTop();
			var docViewBottom = docViewTop + $(window).height();
			var elemTop = $(elem).offset().top;
			var elemBottom = elemTop + $(elem).height();
			return ((elemTop <= docViewBottom) && (elemBottom >= docViewTop));
		}
		function progressBarScroll() {
			if($('.section-index-aboutus .aboutus-bottom').length > 0){
				if (isScrolledIntoView($(".section-index-aboutus .aboutus-bottom")) && !viewedTextCounter) {
          if (isNumber($(this).text())) {
					viewedTextCounter = true;
					$('.counter-count').each(function () {
						$(this).prop('Counter',0).animate({
							Counter: $(this).text()
						}, {
							duration: 4000,
							easing: 'swing',
							step: function (now) {
								$(this).text(Math.ceil(now));
							}
						});
					});
          }
				}
			}
		}
		$(window).scroll(progressBarScroll);
	},
}

HRT.Main = {

}

HRT.Product = {
	init: function(){
		var that = this;
		that.sliderProductRelated();
	},
	sliderProductRelated:function(){
		$('#owlProduct-related').owlCarousel({
			items: 4,
			nav: true,
			dots: false,
			loop: false,	
			lazyLoad:true,
			smartSpeed:1500,
			autoplayTimeout: 1500,
			responsive: {
				0:{
					items:2,
					stagePadding: 20
				},
				768:{
					items:3,
				},
				992:{
					items:4,
					margin: 30
				},
				1200:{
					items:4,
					margin: 30
				}
			}
		});
	},
}

HRT.PageAbout = {
	init: function(){
		var that = this;
		that.slideAbout();
	},
	slideAbout: function(){
		$('.about-slide').owlCarousel({
			loop:true,
			margin:0,
			nav:true,
			dots: true,
			navSpeed:800,
			lazyLoad:true,
			touchDrag: true,
			items:1,
			autoplay:true,
			autoplayTimeout:8000,
			autoplayHoverPause:true,
			navText:['<svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" width="493.356px" height="493.356px" viewBox="0 0 493.356 493.356" style="enable-background:new 0 0 493.356 493.356;" xml:space="preserve"> <g> <path d="M490.498,239.278l-109.632-99.929c-3.046-2.474-6.376-2.95-9.993-1.427c-3.613,1.525-5.427,4.283-5.427,8.282v63.954H9.136 c-2.666,0-4.856,0.855-6.567,2.568C0.859,214.438,0,216.628,0,219.292v54.816c0,2.663,0.855,4.853,2.568,6.563 c1.715,1.712,3.905,2.567,6.567,2.567h356.313v63.953c0,3.812,1.817,6.57,5.428,8.278c3.62,1.529,6.95,0.951,9.996-1.708 l109.632-101.077c1.903-1.902,2.852-4.182,2.852-6.849C493.356,243.367,492.401,241.181,490.498,239.278z"/> </g> </svg>','<svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" width="493.356px" height="493.356px" viewBox="0 0 493.356 493.356" style="enable-background:new 0 0 493.356 493.356;" xml:space="preserve"> <g> <path d="M490.498,239.278l-109.632-99.929c-3.046-2.474-6.376-2.95-9.993-1.427c-3.613,1.525-5.427,4.283-5.427,8.282v63.954H9.136 c-2.666,0-4.856,0.855-6.567,2.568C0.859,214.438,0,216.628,0,219.292v54.816c0,2.663,0.855,4.853,2.568,6.563 c1.715,1.712,3.905,2.567,6.567,2.567h356.313v63.953c0,3.812,1.817,6.57,5.428,8.278c3.62,1.529,6.95,0.951,9.996-1.708 l109.632-101.077c1.903-1.902,2.852-4.182,2.852-6.849C493.356,243.367,492.401,241.181,490.498,239.278z"/> </g> </svg>'],
			onChanged: function (event) {
				setTimeout(function(){
					$('.about-slide').find('.owl-nav button').each(function(index) {
						$(this).attr('aria-label', index + 1);
					});
				}, 400);
			}
		});
	},
}

HRT.Article = {
	init: function() {
		this.tbOfContentsArt();
	},	
	tbOfContentsArt: function(){
		if($('.article-table-contents').length > 0){
			function urlfriendly (slug) {
				//Đổi chữ hoa thành chữ thường
				//Đổi ký tự có dấu thành không dấu
				slug = slug.toLowerCase();
				slug = slug.trim().replace(/á|à|ả|ạ|ã|ă|ắ|ằ|ẳ|ẵ|ặ|â|ấ|ầ|ẩ|ẫ|ậ/gi, 'a');
				slug = slug.replace(/é|è|ẻ|ẽ|ẹ|ê|ế|ề|ể|ễ|ệ/gi, 'e');
				slug = slug.replace(/i|í|ì|ỉ|ĩ|ị/gi, 'i');
				slug = slug.replace(/ó|ò|ỏ|õ|ọ|ô|ố|ồ|ổ|ỗ|ộ|ơ|ớ|ờ|ở|ỡ|ợ/gi, 'o');
				slug = slug.replace(/ú|ù|ủ|ũ|ụ|ư|ứ|ừ|ử|ữ|ự/gi, 'u');
				slug = slug.replace(/ý|ỳ|ỷ|ỹ|ỵ/gi, 'y');
				slug = slug.replace(/đ/gi, 'd');
				//Xóa các ký tự đặt biệt
				slug = slug.replace(/\`|\~|\!|\@|\#|\||\$|\%|\^|\&|\*|\(|\)|\+|\=|\,|\.|\/|\?|\>|\<|\'|\"|\:|\;|_/gi, '_');
				//Đổi khoảng trắng thành ký tự gạch ngang
				slug = slug.replace(/ /gi, "_");
				//Đổi nhiều ký tự gạch ngang liên tiếp thành 1 ký tự gạch ngang
				//Phòng trường hợp người nhập vào quá nhiều ký tự trắng
				slug = slug.replace(/\-\-\-\-\-/gi, '_');
				slug = slug.replace(/\-\-\-\-/gi, '_');
				slug = slug.replace(/\-\-\-/gi, '_');
				slug = slug.replace(/\-\-/gi, '_');
				//Xóa các ký tự gạch ngang ở đầu và cuối
				slug = '@' + slug + '@';
				slug = slug.replace(/\@\-|\-\@|\@/gi, '');
				//In slug ra textbox có id “slug”
				return slug;
			};
			class TableOfContents {
				constructor({ from, to }) {
					this.fromElement = from;
					this.toElement = to;
					// Get all the ordered headings.
					this.headingElements = this.fromElement.querySelectorAll("h1, h2, h3,h4,h5,h6");
					this.tocElement = document.createElement("div")
				}
				/*  Get the most important heading level.
        For example if the article has only <h2>, <h3> and <h4> tags
        this method will return 2.
     */
				getMostImportantHeadingLevel() {
					let mostImportantHeadingLevel = 6; // <h6> heading level
					for (let i = 0; i < this.headingElements.length; i++) {
						let headingLevel = TableOfContents.getHeadingLevel(this.headingElements[i]);
						mostImportantHeadingLevel = (headingLevel < mostImportantHeadingLevel) ?
							headingLevel : mostImportantHeadingLevel;
					}
					return mostImportantHeadingLevel;
				}
				static generateId(headingElement) {
					return urlfriendly(headingElement.textContent)
				}
				static getHeadingLevel(headingElement) {
					switch (headingElement.tagName.toLowerCase()) {							
						case "h2": return 2;
						case "h3": return 3;
							break;
						default: return 4;
					}
				}
				generateTable() {
					let currentLevel = this.getMostImportantHeadingLevel() - 1,
							currentElement = this.tocElement;
					for (let i = 0; i < this.headingElements.length; i++) {
						let headingElement = this.headingElements[i],
								headingLevel = TableOfContents.getHeadingLevel(headingElement),
								headingLevelDifference = headingLevel - currentLevel,
								linkElement = document.createElement("a");
						if (!headingElement.id) {
							headingElement.id = TableOfContents.generateId(headingElement);
						}
						linkElement.href = `#${headingElement.id}`;
						linkElement.textContent = headingElement.textContent;

						if (headingLevelDifference > 0) {
							// Go down the DOM by adding list elements.
							for (let j = 0; j < headingLevelDifference; j++) {
								let listElement = document.createElement("ul"),													
										listItemElement = document.createElement("li");
								listElement.appendChild(listItemElement);
								currentElement.appendChild(listElement);
								currentElement = listItemElement;
							}
							currentElement.appendChild(linkElement);
						} 
						else {
							// Go up the DOM.
							for (let j = 0; j < -headingLevelDifference; j++) {
								currentElement = currentElement.parentNode.parentNode;
							}
							let listItemElement = document.createElement("li");
							listItemElement.appendChild(linkElement);
							currentElement.parentNode.appendChild(listItemElement);
							currentElement = listItemElement;
						}
						currentLevel = headingLevel;
					}
					if(this.tocElement.firstChild != null){
						this.toElement.appendChild(this.tocElement.firstChild);
					}else{
						document.getElementById("table-content-container").remove();
					}
				}
			}
			(function($) {
				var stringtemplate = $('<div id="table-content-container" class="table-of-contents"><div class="table-title"><div class="htitle">Các nội dung chính<span class="toc_toggle">[<a class="icon-list" href="javascript:void(0)">Ẩn</a>]</span></div></div></div>');
				stringtemplate.insertBefore(".article-table-contents");

				new TableOfContents({
					from: document.querySelector(".article-table-contents"),
					to: document.querySelector("#table-content-container")
				}).generateTable();
				$("#table-content-container .icon-list").click(function(){
					$(this).parents("#table-content-container").find("ul:first").slideToggle({ direction: "left" }, 100);
					var texxx = $(this).text();
					if(texxx == "Ẩn"){
						$(this).html("Hiện")
					}else{
						$(this).html("Ẩn")
					}
				})

				var buttontable = '<div class="table-content-button"><button class="btn-icolist"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 511.994 511.994"><path d="M35.537 292.17l-.225-.863 14.613-15.857c9.495-10.333 16.006-18.227 19.544-23.47s5.3-11.326 5.3-18.148c0-10.135-3.326-18.146-9.974-23.984-6.65-5.83-15.9-8.76-27.775-8.76-11.174 0-20.15 3.467-26.923 10.412S.06 226.807.3 236.795l.15.34 24.473.002c0-4.403 1.076-8.9 3.227-12.097s5.105-4.73 8.863-4.73c4.202 0 7.355 1.26 9.457 3.73s3.152 5.8 3.152 9.955c0 2.917-1.04 6.36-3.115 10.313s-5.72 8.458-10.122 13.5L1.28 294.304v15.478h74.847v-17.6h-40.6zM51.9 127.068V37.72L1.28 45.283v17.945h24.215v63.84H1.28v19.812h74.846v-19.812zm21.156 299.964c-3.265-4.33-7.8-7.542-13.574-9.668 5.092-2.325 9.16-5.55 12.2-9.677s4.56-8.643 4.56-13.534c0-9.84-3.5-17.442-10.53-22.806s-16.4-8.046-28.1-8.046c-10.087 0-18.665 2.67-25.736 8S1.418 384.007 1.716 392.6l.15.83h24.327c0-4.403 1.233-5.774 3.707-7.654s5.34-3 8.603-3c4.154 0 7.317 1.065 9.495 3.4s3.262 5.142 3.262 8.555c0 4.3-1.2 7.868-3.632 10.3s-5.884 3.837-10.384 3.837h-11.75v17.6h11.75c4.995 0 8.863 1.475 11.608 3.872s4.117 6.358 4.117 11.597c0 3.76-1.312 6.943-3.93 9.415s-6.133 3.74-10.534 3.74c-3.857 0-7.13-1.662-9.827-4s-4.042-4.803-4.042-9.206H.16l-.147.95c-.247 10.087 3.423 18.042 11.013 23.357s16.453 8.1 26.588 8.1c11.77 0 21.435-2.765 29-8.427S77.96 452.44 77.96 442.55c0-6.033-1.63-11.195-4.894-15.523zm75.7-64.426h363.227v72.645H148.767zm0-143.09h363.227v72.645H148.767zm0-147.483h363.227v72.645H148.767z"></path></svg></button> </div><div class="table-content-fixed"><div class="table-of-header"><span class="hTitle"> Các nội dung chính</span><span class="hClose"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512.001 512.001"><path d="M284.286 256.002L506.143 34.144c7.81-7.81 7.81-20.475 0-28.285s-20.475-7.81-28.285 0L256 227.717 34.143 5.86c-7.81-7.81-20.475-7.81-28.285 0s-7.81 20.475 0 28.285L227.715 256 5.858 477.86c-7.81 7.81-7.81 20.475 0 28.285C9.763 510.05 14.882 512 20 512a19.94 19.94 0 0 0 14.143-5.857L256 284.287l221.857 221.857C481.762 510.05 486.88 512 492 512a19.94 19.94 0 0 0 14.143-5.857c7.81-7.81 7.81-20.475 0-28.285L284.286 256.002z"></path></svg></span></div><div id="clone-table" class="table-of-contents"></div></div>';
				$("#article").append(buttontable).ready(function(){
					var tablehtml = $("#table-content-container").html()
					$("#clone-table").html(tablehtml);
				});
			})(jQuery);						

			$('body').on('click', '#table-content-container ul li a, #clone-table  ul li a', function(e){
				e.preventDefault();
				var id = $(this).attr('href');
				$("html,body").animate({ scrollTop: $(id).offset().top - 70 }, 600)	;
				$('.table-content-fixed').removeClass('active');
			})
			$('.table-content-button .btn-icolist').on('click', function(e){

				$('.table-content-fixed').toggleClass('active');
			})
			$('.table-content-fixed .table-of-header .hClose').on('click', function(e){
				$('.table-content-fixed').toggleClass('active');
			})
			if($('#table-content-container').length > 0){
				var ofsettop_ = $(".article-table-contents").offset().top - 300 ;
				$(window).scroll(function(){
					if($(window).scrollTop() > ofsettop_){
						$(".table-content-button").addClass('active');
					}else{
						$(".table-content-button").removeClass('active');
						$('.table-content-fixed').removeClass('active');
					}
				});		
			}
		}
	}
}

jQuery(document).ready(function(){ 
	HRT.init();
});




