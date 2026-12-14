function errorMsg(msg) {
	let errorMsgHolder = $("#errorMsgHolder");
	let mobileErrMsg = $("#mobileErrMsg");
	
	errorMsgHolder.text(msg);
	mobileErrMsg.text(msg);
	
	errorMsgHolder.fadeIn();
	mobileErrMsg.fadeIn();
	
	setTimeout(() => {errorMsgHolder.fadeOut()}, 5000);
	setTimeout(() => {mobileErrMsg.fadeOut()}, 5000);
}

function uploadPhotos(clientPhone) {

	let user_token = $("#user_token").val();	
	let serialNo = 0;

	let uploadAttemptList = [];
	let uploadFailedList = [];
	
	uploadingWindow.fadeIn();
	
	photoDataList.forEach((photo) => {
		
		let data = new FormData();
		data.append("file_submit", 1);
		data.append("phone", clientPhone);
		data.append("token", user_token);
		data.append("serialNo", serialNo);

		data.append("id", photo.id);
		data.append("image", photo.file);
		data.append("size", photo.size);
		data.append("page", photo.page);
		data.append("border", photo.border);
		data.append("quantity", photo.number);

		let xhr = new XMLHttpRequest();
		xhr.open('POST', '/backend/file_upload.php');

		xhr.addEventListener("readystatechange", function(e){
			if (this.readyState == 4) {
				console.log(this.responseText);

				if(this.responseText == 'failed') {
					errorMsg("Помилка завантаження файлів");
					uploadFailedList.push(photo.file);
					uploadAttemptList.push(photo.file);

					if (uploadAttemptList.length == photoDataList.length) {
						send_mail_request(clientPhone);
						setTimeout(() => {uploadingWindow.fadeOut(100)}, 2000);
						setTimeout(() => {checkoutConfirmedWindow.fadeIn()}, 2099);
					}

					return;
				}

				uploadAttemptList.push(photo.file);

				if (uploadFailedList.length != 0) {
					errorMsg("ЧАСТИНА ФЙЛІВ НЕ БУЛО ЗАВАНТАЖЕНО ЧЕРЕЗ ВТРАТУ З'ЄДНАННЯ");
				}

				if (uploadAttemptList.length == photoDataList.length) {
					send_mail_request(clientPhone);
					setTimeout(() => {uploadingWindow.fadeOut(100)}, 2000);
					setTimeout(() => {checkoutConfirmedWindow.fadeIn()}, 2099);
				}


			}
		})

		xhr.upload.addEventListener("progress", function(event) {
			console.log("uploading");
		});

		xhr.addEventListener('error', function(){
			errorMsg("ЧАСТИНА ФЙЛІВ НЕ БУЛО ЗАВАНТАЖЕНО ЧЕРЕЗ ВТРАТУ З'ЄДНАННЯ");
			uploadFailedList.push(photo.file);
		});

		xhr.send(data);

		serialNo += 1;
	
	})
}

function send_mail_request(clientPhone) {
	let user_token = $("#user_token").val();

	let clientName = clientNameInput.val();
	let clientEmail = clientEmailInput.val();
	let clientReview = clientReviewInput.val();	
			
	let data = new FormData();
	data.append("mail_submit", 1);
	data.append("name", clientName);
	data.append("phone", clientPhone);
	data.append("email", clientEmail);
	data.append("review", clientReview);
	data.append("token", user_token);
	data.append("fileTotal", photoDataList.length);
	data.append("totalPrice", totalPriceUpdate());

	let xhr = new XMLHttpRequest();
	xhr.open('POST', '/backend/send_mail.php');

	xhr.addEventListener("readystatechange", function(e){
		if (this.readyState == 4) {
			console.log(this.responseText);
		}
	})

	xhr.send(data);

}

// uploadPhotos();

// checkout handler
const checkoutBtn = $("#checkoutBtn");
const checkoutConfirmWindow = $("#checkoutConfirmWindow");
const checkoutConfirmBtn = checkoutConfirmWindow.find("#checkoutConfirmBtn");
const checkoutCancelBtn = checkoutConfirmWindow.find("#checkoutCancelBtn");
const checkoutConfirmedWindow = $("#checkoutConfirmedWindow");
const resetBtn = checkoutConfirmedWindow.find("#resetBtn");
const uploadingWindow = $("#uploadingWindow");

//inputs
const clientNameInput = $("#clientName");
const clientPhoneInput = $("#clientPhone");
const clientEmailInput = $("#clientEmail");
const clientReviewInput = $("#clientReview");


// name validation
let nameOk = false;
clientNameInput.unbind().keyup((event) => {
	event.stopPropagation();
	
	let value = clientNameInput.val();
	if (!value) {
		errorMsg('Введіть дійсне ім’я, принаймні 1 символ');
		clientNameInput.val(value)
	} else {
		nameOk = true;
	}
})

// phone number validation
let phoneNumberOk = false;
clientPhoneInput.unbind().keyup((event) => {
	event.stopPropagation();
	
	let value = clientPhoneInput.val();
	if (!value) {
		errorMsg('Введіть дійсний номер телефону (10 цифр)');
		clientPhoneInput.val(value);
	} else if (value.length < 13) {
		if(value.length == 3 || value.length == 7 ||  value.length == 10) {
			clientPhoneInput.val(value + "-");
		}
	} else if (value.length == 13) {} {
		phoneNumberOk = true;
	}
})



// checkout confirm button click handling
checkoutConfirmBtn.click((event) => {
	event.stopPropagation();
	
	checkoutConfirmWindow.fadeOut(100);
	
	// values
	let clientPhone = clientPhoneInput.val();

	let data = new FormData();
	data.append("init_submit", 1);
	data.append("phone", clientPhone);
	data.append("token", $("#user_token").val());

	let xhr = new XMLHttpRequest();
	xhr.open('POST', '/backend/new_upload.php');

	xhr.addEventListener('readystatechange', function(){
		if(this.readyState == 4 || this.status == 'ok') {
			console.log(this.responseText);

			if (this.responseText == "failed") {
				uploadingWindow.fadeOut(100);
				errorMsg("Помилка відправки замовлення, спробуйте ще раз");
				return;
			}

			uploadPhotos(clientPhone);
		}
	})

	xhr.upload.addEventListener("progress", function(event) {
		console.log("init_requesting");
	});

	xhr.addEventListener('error', function(){
		errorMsg("Помилка відправки замовлення через втрату з'єднання, спробуйте ще раз");
	});

	xhr.send(data);
})

// window cancel
checkoutCancelBtn.click((event) => {
	event.stopPropagation();
	checkoutConfirmWindow.fadeOut();
})

// window pop up
checkoutBtn.click((event) => {
	event.stopPropagation();

	if(!nameOk || !phoneNumberOk) {
		errorMsg('Потрібно вказати ім"я та номер телефону');
		details.slideUp();
		info.slideDown();
		detailsContainer.find(".column-header").slideUp();
		infoContainer.removeClass("mt-auto");
		checkoutContainer.addClass("mt-auto");
		return null;
	}

	if(photoDataList.length == 0) {
		errorMsg('Будь ласка, додайте принаймні одне зображення');
		return null;
	}

	checkoutConfirmWindow.fadeIn();
})

// reset 
resetBtn.click((event)=> {
	event.stopPropagation();
	checkoutConfirmedWindow.fadeOut(100);
	$(window).unbind();
	window.location.reload(true);
})

// mobile
const mobileTocheckoutBtn = $("#mobileToCheckout");
mobileTocheckoutBtn.click(() => {
	$('#sidebarRight').fadeIn();
})

const mobileTocheckoutCloseBtn = $("#checkoutCloseBtn");
mobileTocheckoutCloseBtn.click(() => {
	$('#sidebarRight').fadeOut();
})