const detailsContainer = $("#detailsContainer");
const detailsBtn = detailsContainer.find("#detailsBtn");
const details = detailsContainer.find("#details");

const infoContainer = $("#infoContainer");
const infoBtn = infoContainer.find("#infoBtn");
const info = infoContainer.find("#info");

const checkoutContainer = $("#checkoutContainer");


// order view controll
detailsBtn.click(() => {
	infoBtn.trigger("click");
})

// info view control
infoBtn.click(() => {
	detailsContainer.find(".column-header").slideToggle();
	details.slideToggle();
	infoContainer.toggleClass("mt-auto");
	checkoutContainer.toggleClass("mt-auto");
	info.slideToggle();
})