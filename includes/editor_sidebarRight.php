<div id="sidebarRight" class="max-h-screen shadow flex flex-col w-full fixed top-0 left-0 z-40 bg-white lg:static lg:w-1/3 hidden lg:flex min-h-screen lg:min-h-full">
	
	<div class="w-full py-2 px-4 lg:hidden flex justify-between">
		<span id="mobileErrMsg" class="p-2 rounded text-xs text-center bg-red-200 text-red-600 hidden mx-2"></span>
		<span id="checkoutCloseBtn" class="ml-auto cursor-pointer p-2 rounded bg-indigo-500 text-white">Повернутись</span>
	</div>
	
	<div id="detailsContainer" class="">
		<div id="detailsBtn" class="flex items-center p-4 shadow cursor-pointer">
			<span class="flex items-center justify-center bg-indigo-500 text-white w-8 h-8 rounded-full">1</span>
			<span class="ml-4 text-lg">Деталі замовлення</span>
			<span class="ml-auto">
				<svg class="fill-current" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm-1.25 17.292l-4.5-4.364 1.857-1.858 2.643 2.506 5.643-5.784 1.857 1.857-7.5 7.643z"/></svg>
			</span>
		</div>
		<div class="column-header mt-2 flex justify-between px-8 mx-auto text-sm text-gray-600 sm:w-3/5 lg:w-full">
			<span>Розмір</span>
			<span>Кількість</span>
			<span>Вартість</span>
		</div>
		<div id="details" class="overflow-y-scroll w-full mx-auto sm:w-3/5 lg:w-full"></div>
	</div>
	
	<div id="infoContainer" class="mt-auto duration-500">
		<div id="infoBtn" class="flex items-center p-4 shadow cursor-pointer">
			<span class="flex items-center justify-center bg-indigo-500 text-white w-8 h-8 rounded-full">2</span>
			<span class="ml-4 text-lg">Інформація</span>
		</div>
		<div id="info" class="overflow-y-scroll hidden px-8 py-4 mx-auto sm:w-3/5 lg:w-full">
			
			<input id="clientName" type="text" name="Name" placeholder="Ваше ім'я (обов'язково)" class="px-2 py-1 border-b border-indigo-500 text-sm mt-4 w-full text-indigo-500">
			
			<input id="clientPhone" type="text" maxlength="13" name="Phone" placeholder="Номер телефону (обов'язково)" class="px-2 py-1 border-b border-indigo-500 text-sm mt-4 w-full text-indigo-500">
			
			<input id="clientEmail" type="email" name="Email" placeholder="Email" class="px-2 py-1 border-b border-indigo-500 text-sm mt-4 w-full text-indigo-500">
			
			<textarea id="clientReview" name="Review" placeholder="Коментарі до замовлення" class="px-2 py-1 border-b border-indigo-500 text-sm mt-4 w-full text-indigo-500"></textarea>
		
		</div>
	</div>

	<div id="checkoutContainer" class="p-4">
		<div class="flex items-center justify-between">
			<span>Загальна вартість</span>
			<span id="totalAmount"></span>
		</div>
		
		<div id="checkoutBtn" class="w-full mx-auto rounded-full px-4 py-2 text-lg bg-indigo-500 text-white font-semibold text-center mt-4 cursor-pointer mx-auto sm:w-3/5 lg:w-full">Замовити</div>
	</div>

</div>
