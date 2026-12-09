$(document).ready(function() {

	$("#zvonok,#cons1,#cons2").submit(function() {
		$.ajax({
			type: "POST",
			url: "rest.php",
			data: $(this).serialize()
		}).done(function() {
			alert("«¿ﬂ¬ ¿ œ–»Õﬂ“¿!");
		$('form').find('input[type=text], textarea').val('');
		});	
		return false;
		
	});

});
