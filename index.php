<?php  

session_start();
$_SESSION["user_token"] = time();

?>

<!DOCTYPE html>
<html lang="uk">
<head>
    <!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=AW-11088520847"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'AW-11088520847');
</script>
	<title>Друк фото онлайн</title>
	<meta charset="utf-8">
	<meta name="description" content="Друк улюблених фото не виходячи з дому. Виберіть найкращі фотографії з телефону, компьютера або планшету та відправте в друк просто і швидко." />
	<meta name="keywords" content="фото друк друк фото чернівці друк онлайн печать фотографий размеры фотографий печать отографий с телефона фотодрук друк фото роздрукувати фото фото зробити фотодрук чернівці фотодрук через інтернет дешево
foto com фотор печать фотографий онлайн фото напечатать druk фотовдрук фото в друк  fotovdruk">
	<meta name="viewport" content="width=device-width,initial-scale=1.0,shrink-to-fit=no">
	<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@100;200;300;400;500;600;700;800;900&display=swap" rel="stylesheet"> 		
	<link rel="stylesheet" type="text/css" href="./css/tailwind.css">
	<link rel="stylesheet" type="text/css" href="./css/custom.css">
	<link rel="shortcut icon" href="/favicon.png" type="image/png"/>
	<script src="https://kit.fontawesome.com/2075fde2cf.js" crossorigin="anonymous"></script>
</head>
<input id="user_token" hidden value="<?php echo $_SESSION["user_token"]; ?>">
<body class="bg-gray-100 select-none"> 
	<div class="mx-auto min-h-screen max-h-screen">

		<?php include './includes/header.php' ?>

		<main class="text-indigo-500 min-h-full w-full fixed mt-16 lg:static lg:mt-0 z-30">

			<?php include './includes/landingPart.php' ?>

			<?php include './includes/editor.php' ?>

		</main>

		<div id="checkoutConfirmWindow" class="text-xs absolute flex flex-col items-center justify-center p-4 z-50 bg-gray-100 rounded shadow-lg text-indigo-500 hidden w-64">
			<div class="text-center">
				Будь ласка, підтвердьте перед відправкою замовлення
			</div>
			<div  class="flex items-center justify-center mt-4">
				<span id="checkoutCancelBtn" class="mx-2 px-4 py-2 rounded cursor-pointer border border-indigo-500">Повернутись</span>
				<span id="checkoutConfirmBtn" class="mx-2 px-4 py-2 rounded cursor-pointer border border-indigo-500 bg-indigo-500 text-white font-semibold">Підтвердити</span>
			</div>
		</div>

		<div id="checkoutConfirmedWindow" class="absolute flex flex-col items-center justify-center p-4 z-50 bg-gray-100 rounded shadow-lg text-indigo-500 text-xs w-64 hidden">
			<div class="text-center mt-2">
				Ваше замовлення відправлено. Ми зв'яжемося з вами якомога швидше. <br> <span class="text-green-500 font-semibold"> Дякуєм за ваше замовлення.</span>
			</div>
			<div  class="flex items-center justify-center mt-2 mx-auto text-center">
				<span id="resetBtn" class="mx-2 px-4 py-2 rounded cursor-pointer border border-indigo-500 bg-indigo-500 text-white font-semibold mx-auto">Закрити</span>
			</div>
		</div>

		<div id="uploadingWindow" class="absolute flex flex-col items-center justify-center p-4 z-50 bg-gray-100 rounded shadow-lg text-indigo-500 text-xs w-64 hidden">
			<div class="text-center mt-2">
				Ваше замовлення зберігається <br> <span class="text-red-600 font-semibold"> Не закривайте вкладку браузера</span>
			</div>
			<div id="uploadingProgressCircle" class="mt-4 text-center mx-auto">
				<svg class="fill-current mx-auto" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm8 12c0 4.418-3.582 8-8 8s-8-3.582-8-8 3.582-8 8-8 8 3.582 8 8zm-19 0c0-6.065 4.935-11 11-11v2c-4.962 0-9 4.038-9 9 0 2.481 1.009 4.731 2.639 6.361l-1.414 1.414.015.014c-2-1.994-3.24-4.749-3.24-7.789z"/></svg>
			</div>
		</div>
	</div>

	<div id="errorMsgHolder" class="hidden fixed px-4 py-2 rounded bg-red-200 mx-auto text-red-600 z-40">
		
	</div>




	<script type="text/javascript" src="./js/jquery.min.js"></script>
	<script type="text/javascript" src="./js/jquery-cookie.min.js"></script>
	<script type="text/javascript" src="./js/photo.js"></script>
	<script type="text/javascript" src="./js/sidebarRight.js"></script>
	<script type="text/javascript" src="./js/checkout.js"></script>
</body>
</html>