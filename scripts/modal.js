function openModal(event) {
	
	let modal = $("#modal");
	let btn = $("#" + event.target.id);
	let contentModal = $("#" + btn.attr("data-modal"));
	
	
	modal.removeClass("hidden");
	contentModal.removeClass("hidden");
	
	let span = $(".close:first");
	// When the user clicks on <span> (x), close the modal
	span.click(function() {
		modal.addClass("hidden");
		contentModal.addClass("hidden");
	});
	
	// When the user clicks anywhere outside of the modal, close it
	$(window).click(function(event) {
	  	if (event.target == modal[0]) {
			modal.addClass("hidden");
			contentModal.addClass("hidden");
	  	}
	});
}