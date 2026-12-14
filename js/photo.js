const fileInput = document.querySelector("#fileInput"); 
const middle = $("#middle");
const editor = $("#editor");
let photoContainer = $("#photoContainer");
let photoDataList = [];

let priceObj = {
	'10x15': 15,
	'15x21': 35,
	'21x30': 70,
	'30x40': 140,
	'Polaroid': 17
}

// refer click handler
const fileInputReferBtn = $("#fileInputRefer");
fileInputReferBtn.click(() => {
	$(fileInput).trigger("click")
})

const headerDownloadBtn = $("#headerDownloadBtn");
headerDownloadBtn.click(() => {
	$(fileInput).trigger("click")
})


// detecting fileInput entry
fileInput.addEventListener('change' ,function() {

	// prevention of window reloaad
	$(window).on('beforeunload', function (event) {
	  event.preventDefault();
	  event.returnValue = "Don't do this";
	  delete event['returnValue'];
	  return '';
	});

	// changing the view
	middle.fadeOut();
	headerDownloadBtn.fadeOut();
	setTimeout(()=>{editor.fadeIn()}, 399);

	// photoDataList create
	Array.prototype.map.call(fileInput.files, (file) => {
		let uniqe_id = Date.now() * Math.random() *10 -1;
		photoDataList.push({
			id: uniqe_id,
	 		file: file,
	 		size: '10x15',
	 		page: 'Глянцева',
	 		border: 'без рамки',
	 		number: 1,
	 		price: 15
		})
	})
	// update total price
	totalPriceUpdate();

	// visual photo and sidebar data create
	photoDataList.forEach((photo)=> {

		addPhoto(photo);

		// sidebar detail create
		// addSidebarData(photo);
		updateSidebarData();
	})
})


// adding extra photo
const additionalFilesInput = document.querySelector("#additionalFilesInput");

additionalFilesInput.addEventListener("change", () => {
	// photoDataList append
	Array.prototype.map.call(additionalFilesInput.files, (file) => {
		let uniqe_id = Date.now() * Math.random() *10 -1;
		
		let new_obj = {
			id: uniqe_id,
	 		file: file,
	 		size: '10x15',
	 		page: 'Глянцева',
	 		border: 'без рамки',
	 		number: 1,
	 		price: 15
		}
		
		photoDataList.push(new_obj);
		addPhoto(new_obj);
		updateSidebarData();
		// update total price
		totalPriceUpdate();
	})
})



// calculator of total value
function totalPriceUpdate() {
	
	let totalAmount = $("#totalAmount");
	let total = 0;

	photoDataList.forEach((data) => {
		total += priceObj[data.size] * data.number;
	})

	totalAmount.text(total + ' грн')

	return total;
}

// update sidebar data
function updateSidebarData() {
	let size_10x15 = 0;
	let size_15x21 = 0;
	let size_21x30 = 0;
	let size_30x40 = 0;
	let size_Polaroid = 0;

	photoDataList.forEach((data, index) => {
		if (data.size == "10x15") {
			size_10x15 += Number(data.number);
		}
		if (data.size == "15x21") {
			size_15x21 += Number(data.number);
		}
		if (data.size == "21x30") {
			size_21x30 += Number(data.number);
		}
		if (data.size == "30x40") {
			size_30x40 += Number(data.number);
		}
		if (data.size == "Polaroid") {
			size_Polaroid += Number(data.number);
		}
	})
	let photoDataContainer = $("#sidebarRight #detailsContainer #details");

	photoDataContainer.empty();
	photoDataContainer.append(
		`<div class="photo-data mt-2 flex justify-between px-8">
			<span class="size">10x15</span>
			<span class="number">${size_10x15}</span>
			<span class="price">${size_10x15 * priceObj['10x15']} грн</span>
		</div>`
	);

	photoDataContainer.append(
		`<div class="photo-data mt-2 flex justify-between px-8">
			<span class="size">15x21</span>
			<span class="number">${size_15x21}</span>
			<span class="price">${size_15x21 * priceObj['15x21']} грн</span>
		</div>`
	);

	photoDataContainer.append(
		`<div class="photo-data mt-2 flex justify-between px-8">
			<span class="size">21x30</span>
			<span class="number">${size_21x30}</span>
			<span class="price">${size_21x30 * priceObj['21x30']} грн</span>
		</div>`
	);

	photoDataContainer.append(
		`<div class="photo-data mt-2 flex justify-between px-8">
			<span class="size">30x40</span>
			<span class="number">${size_30x40}</span>
			<span class="price">${size_30x40 * priceObj['30x40']} грн</span>
		</div>`
	);

	photoDataContainer.append(
		`<div class="photo-data mt-2 flex justify-between px-8">
			<span class="size">Polaroid</span>
			<span class="number">${size_Polaroid}</span>
			<span class="price">${size_Polaroid * priceObj['Polaroid']} грн</span>
		</div>`
	);

}


// photo sidebar data adder
function addSidebarData(photo, method="prepend") {
	let photoDataContainer = $("#sidebarRight #detailsContainer #details");
		
	if(method == 'append') {
		photoDataContainer.append(
			`<div data-id="${photo.id}" class="photo-data mt-2 flex justify-between px-8">
				<span class="size">${photo.size}</span>
				<span class="number">${photo.number}</span>
				<span class="price">${photo.price}uah</span>
			</div>`
		);

		return;
	}

	photoDataContainer.prepend(
		`<div data-id="${photo.id}" class="photo-data mt-2 flex items-center w-full justify-between px-8">
			<span class="size">${photo.size}</span>
			<span class="number">${photo.number}</span>
			<span class="price">${photo.price}uah</span>
		</div>`
	);
}


// photo adder
function addPhoto(photo) {
	let reader = new FileReader();
	 	
 	reader.addEventListener('load', function(){
 		let result = reader.result	 		
 		photoContainer.append(
 			`<div data-id="${photo.id}" class="photo flex flex-col justify-center w-64 mt-6 mx-auto">
				
				<div class="mx-auto w-full h-40 shadow relative">
					<span class="absolute top-0 right-0 flex items-center p-2 bg-white shadow text-indigo-500">
						
						<span id="photoCopyBtn" class="mx-1 cursor-pointer">
							<svg class="fill-current" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"><path d="M22 6v16h-16v-16h16zm2-2h-20v20h20v-20zm-24 17v-21h21v2h-19v19h-2z"/></svg>
						</span>
						
						<span id="photoDeleteBtn" class="mx-1 cursor-pointer">
							<svg class="fill-current" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"><path d="M9 19c0 .552-.448 1-1 1s-1-.448-1-1v-10c0-.552.448-1 1-1s1 .448 1 1v10zm4 0c0 .552-.448 1-1 1s-1-.448-1-1v-10c0-.552.448-1 1-1s1 .448 1 1v10zm4 0c0 .552-.448 1-1 1s-1-.448-1-1v-10c0-.552.448-1 1-1s1 .448 1 1v10zm5-17v2h-20v-2h5.711c.9 0 1.631-1.099 1.631-2h5.315c0 .901.73 2 1.631 2h5.712zm-3 4v16h-14v-16h-2v18h18v-18h-2z"/></svg>
						</span>
													
					</span>
					<img src="${result}" class="h-40 mx-auto my-auto">
				</div>
				
				<div class="menu flex justify-between border-t border-indigo-500 py-2 mt-4">
					
					<div class="sizeHolder flex flex-col items-center mx-1 cursor-pointer">
						
						<span class="">
							<svg class="fill-current" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M0 3v18h24v-18h-24zm22 16h-20v-14h20v14zm-13.987-12l-4.013 4.013v-4.013h4.013zm-4.013 5.987l4.013 4.013h-4.013v-4.013zm16-5.987v4.013l-4.013-4.013h4.013zm0 10h-4.013l4.013-4.013v4.013z"/></svg>
						</span>
						
						<span class="val text-xs">${photo.size}</span>																				
					</div>
					
					<div class="borderHolder flex flex-col items-center mx-1 cursor-pointer">
						<span>
							<svg class="fill-current" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M5 8.5c0-.828.672-1.5 1.5-1.5s1.5.672 1.5 1.5c0 .829-.672 1.5-1.5 1.5s-1.5-.671-1.5-1.5zm9 .5l-2.519 4-2.481-1.96-4 5.96h14l-5-8zm8-4v14h-20v-14h20zm2-2h-24v18h24v-18z"/></svg>
						</span>
						
						<span class="val text-xs text-center">${photo.border}</span>

						
					
					</div>
					
					<div class="pageHolder flex flex-col items-center mx-1 cursor-pointer">
						<span>
							<svg class="fill-current" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M22 2v20h-20v-20h20zm2-2h-24v24h24v-24z"/></svg>
						</span>
						
						<span class="val text-xs">${photo.page}</span>

						
					</div>
					
					<div class="numberHolder flex flex-col items-center mx-1 cursor-pointer">
						<span>
							<svg class="fill-current" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M9 12c0-.552.448-1 1.001-1s.999.448.999 1-.446 1-.999 1-1.001-.448-1.001-1zm6.2 0l-1.7 2.6-1.3-1.6-3.2 4h10l-3.8-5zm5.8-7v-2h-21v15h2v-13h19zm3 2v14h-20v-14h20zm-2 2h-16v10h16v-10z"/></svg>
						</span>
						<span class="val text-xs">${photo.number}</span>
					</div>
				</div>

				<div class="sizePicker bg-white w-full flex items-center justify-between border border-indigo-500 rounded hidden">
					<span data-price="15" class="mx-2 cursor-pointer">10x15</span>
					<span data-price="35" class="mx-2 cursor-pointer">15x21</span>
					<span data-price="70" class="mx-2 cursor-pointer">21x30</span>
					<span data-price="140" class="mx-2 cursor-pointer">30x40</span>
					<span data-price="17" class="mx-2 cursor-pointer">Polaroid</span>
				</div>

				<div class="borderPicker bg-white w-full flex items-center justify-between border border-indigo-500 rounded hidden">
					<span class="mx-2 cursor-pointer">з рамкою</span>
					<span class="mx-2 cursor-pointer">без рамки</span>
				</div>

				<div class="pagePicker bg-white w-40 flex items-center justify-between border border-indigo-500 rounded hidden">
					<span class="mx-2 cursor-pointer">Глянцева</span>
					<span class="mx-2 cursor-pointer">Матова</span>
				</div>

				<div class="numberPicker bg-white w-32 flex items-center justify-between border border-indigo-500 rounded hidden">
					<span class="mx-2 cursor-pointer">Кількість</span>
					<div class="flex items-center inline"> 
						
						<span class="left mx-2 cursor-pointer">
							<svg class="fill-current" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"><path d="M12 2c5.514 0 10 4.486 10 10s-4.486 10-10 10-10-4.486-10-10 4.486-10 10-10zm0-2c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm6 13h-12v-2h12v2z"/></svg>
						</span>

						<input id="quantityInput" type="number" name="Quantity" class="w-12" value="${photo.number}">
						
						<span class="right mx-2 cursor-pointer">
							<svg class="fill-current" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"><path d="M12 2c5.514 0 10 4.486 10 10s-4.486 10-10 10-10-4.486-10-10 4.486-10 10-10zm0-2c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm6 13h-5v5h-2v-5h-5v-2h5v-5h2v5h5v2z"/></svg>
						</span>
					<div>
				</div>
			
			</div>`
 		);

 		// event binding 	 		
 		bindEvent();
	
	})

	reader.readAsDataURL(photo.file);
}



// eventbinder function
function bindEvent() {
	
	photoDataList.forEach((data, index) => {
		
		let photoEl = $(`.photo[data-id='${data.id}']`);

		let sizeHolder = photoEl.find('.sizeHolder');
		let borderHolder = photoEl.find('.borderHolder');
		let pageHolder = photoEl.find('.pageHolder');
		let numberHolder = photoEl.find('.numberHolder');

		let deleteBtn = photoEl.find("#photoDeleteBtn");
		let copyBtn = photoEl.find("#photoCopyBtn");
			
		// delete handler
		deleteBtn.unbind().click(() => {
			let photo_id = photoEl.data("id");
			photoDataList = photoDataList.filter((data, index) => {
				if(data.id != photo_id) {
					return data
				}
			})
			// $(`#sidebarRight #detailsContainer #details .photo-data[data-id='${photo_id}']`).remove();
			photoEl.remove();
			// update total price
			totalPriceUpdate();
			updateSidebarData();
		})

		// copy handler
		copyBtn.unbind().click(() => {
			let photo_id = photoEl.data("id");
			let new_id = Date.now() * Math.random() * 10 -1;

			let old_obj = photoDataList.filter((data, index) => {
				if(data.id == photo_id) {
					return data;
				}
			})

			let new_obj = {
				id: new_id,
		 		file: old_obj[0].file,
		 		size: old_obj[0].size,
		 		page: old_obj[0].page,
		 		border: old_obj[0].border,
		 		number: old_obj[0].number,
		 		price: old_obj[0].price
			}
			
			photoDataList.push(new_obj);

			addPhoto(new_obj);
			updateSidebarData();
			// update total price
			totalPriceUpdate();
		})
		

		// size selector

		sizeHolder.unbind().click((event) => {		
			event.stopPropagation();
			photoEl.find('.borderPicker').fadeOut(0);
			photoEl.find('.pagePicker').fadeOut(0);
			photoEl.find('.numberPicker').fadeOut(0);
			
			let sizeHolderVal = $(sizeHolder).find('.val');
			let picker = $(photoEl).find('.sizePicker');
			
			picker.fadeToggle();
			
			let options = picker.find('span');
			options.each(function(indx, option){
				$(option).unbind().click(function(event){
					event.stopPropagation();
					picker.fadeOut();
					sizeHolderVal.text(option.textContent);
					let parentID = photoEl.data('id');
					// let price = $(option).data("price");

					changePhotoData(parentID, 'size', option.textContent);
					
					// changePhotoData(parentID, 'price', price);

					// update total price
					totalPriceUpdate();
				})				
			})
		})


		// border selector
		
				
		borderHolder.unbind().click((event) => {
			
			event.stopPropagation();
			photoEl.find('.sizePicker').fadeOut(0);
			photoEl.find('.pagePicker').fadeOut(0);
			photoEl.find('.numberPicker').fadeOut(0);
			
			let borderHolderVal = $(borderHolder).find('.val');
			let picker = $(photoEl).find('.borderPicker');
			picker.fadeToggle();
			
			let options = picker.find('span');
			options.each(function(indx, option){
				$(option).unbind().click(function(event){
					event.stopPropagation();
					picker.fadeOut();
					borderHolderVal.text(option.textContent);
					let parentID = photoEl.data('id');
					changePhotoData(parentID, 'border', option.textContent);
				})				
			})
		})

		// page selector
		
			
		pageHolder.unbind().click((event) => {
			
			event.stopPropagation();
			photoEl.find('.borderPicker').fadeOut(0);
			photoEl.find('.sizePicker').fadeOut(0);
			photoEl.find('.numberPicker').fadeOut(0);
			
			let pageHolderVal = $(pageHolder).find('.val');
			let picker = $(photoEl).find('.pagePicker');
			picker.fadeToggle();
			
			let options = picker.find('span');
			options.each(function(indx, option){
				$(option).unbind().click(function(event){
					event.stopPropagation();
					picker.fadeOut();
					pageHolderVal.text(option.textContent);
					let parentID = photoEl.data('id');
					changePhotoData(parentID, 'page', option.textContent);
				})			
			})
		})


		// number selector
		
			
		numberHolder.unbind().click((event) => {
			
			event.stopPropagation();
			photoEl.find('.borderPicker').fadeOut(0);
			photoEl.find('.sizePicker').fadeOut(0);
			photoEl.find('.pagePicker').fadeOut(0);
			
			let numberHolderVal = $(numberHolder).find('.val');
			let picker = $(photoEl).find('.numberPicker');
			picker.fadeToggle();
			
			let numberInput = picker.find('#quantityInput');
			let leftBtn = picker.find('.left');	
			let rightBtn = picker.find('.right');
			let parentID = photoEl.data('id');
			
			leftBtn.unbind().click((event) => {
				event.stopPropagation();
				console.log(parentID);
				let cval = Number(numberInput.val());
				if (cval > 1) {
					numberInput.val(cval - 1)
				}
				let value = numberInput.val();
				numberHolderVal.text(value);
				changePhotoData(parentID, 'number', value);
			})

			rightBtn.unbind().click((event) => {
				event.stopPropagation();
				let cval = Number(numberInput.val());;
				numberInput.val(cval + 1)
				let value = numberInput.val();
				numberHolderVal.text(value);
				changePhotoData(parentID, 'number', value);
			})

			numberInput.unbind().change(() => {			
				let value = numberInput.val();
				numberHolderVal.text(value);
				changePhotoData(parentID, 'number', value);
			})		
		})
	})
}

// sidebar updater
function changePhotoData(id, key, value) {

	photoDataList.forEach(function(data){
		if(data.id == id) {
			let priceObj = {
				'10x15': 15,
				'15x21': 35,
				'21x30': 70,
				'30x40': 140,
				'Polaroid': 17
			}
			
			data[key] = value;
			
			let orderDetailsContainer = $("#sidebarRight #details");
			
			let sidebarDetails = orderDetailsContainer.find(`.photo-data[data-id='${data.id}']`);
			
			if(key == 'size') {
				data.size = value;
				totalPriceUpdate();
				updateSidebarData();
				sidebarDetails.find('.size').text(value);
				sidebarDetails.find('.price').text(priceObj[data.size] * data.number + 'uah');
				return;
			}
			

			if(key == 'number') {

				data.number = value;
				totalPriceUpdate();
				updateSidebarData();
				sidebarDetails.find('.number').text(value);
				sidebarDetails.find('.price').text(priceObj[data.size] * data.number + 'грн');
				return;
			}

			sidebarDetails.find(`.${key}`).text(value)
		}
	})
}