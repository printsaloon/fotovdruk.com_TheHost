<div id="editor" class="w-full min-h-full hidden">

	<div class="lg:pl-8 flex w-full min-h-full">

		<div class="w-full min-h-full">

			<div id="menuBar" class="p-4 border-b flex items-center">
				<h2 class="font-semibold text-lg text-gray-800">Мої фотографії</h2>
				<div class="ml-auto">
					<input id="additionalFilesInput" type="file" name="AdditionFiles" hidden multiple accept="image/*">
					<label for="additionalFilesInput" class="px-4 py-1 rounded-full text-white font-semibold text-indigo-500 border border-indigo-500 cursor-pointer hover:bg-indigo-500 hover:text-white duration-500">Додати</label>
				</div>

				<div id="mobileToCheckout" class="ml-2 lg:hidden">
					<label class="px-4 py-1 rounded-full text-white font-semibold text-indigo-500 border border-indigo-500 cursor-pointer hover:bg-indigo-500 hover:text-white duration-500">Далі</label>
				</div>
			</div>

			<div id="photoContainer" class="flex flex-wrap overflow-y-scroll mb-20 lg:mb-0">
				
			</div>
		
		</div>

		<?php include 'editor_sidebarRight.php' ?>
	
	</div>

</div>