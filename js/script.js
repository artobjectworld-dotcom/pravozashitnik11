$(document).ready(function() {
	$('.fancybox').fancybox();
	
	// Check all forms
	$('body form').on('submit',function(el){
		
		errors = $(this).find('input[type=text]');
		var e = 0,
		error_block = '<div class="error_block">Заполните это поле</div>';
		$.each(errors,function(){
			if($(this).val() == '') {
				e++;
				$(this).after(error_block);
			}
		})
		if(e == 0) {
			console.log('Error = ',e);
		//	$(this).submit();
		}
		else {
			el.preventDefault();
			console.log('Error = ',e);
			$('.error_block').delay(1500).animate({opacity:0},500,function(){$('.error_block').remove()});
		}
	})
});

$(document).ready(function(){
	$("#countdown, #countdown_down") .countdown({
		date: "17 march 2017 00:00:00",
		format: "on"
	},
	
	function() {
		// callback function
	});
 
 
});

setTimeout(function() {
	$('#pop').fadeOut('fast');
}, 3000);