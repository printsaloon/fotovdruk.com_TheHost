<?php 

session_start();

require "email.php"; 

if(isset($_POST['mail_submit'])) {
	
	$clientName = htmlspecialchars($_POST["name"]);	
	$clientPhone = htmlspecialchars($_POST["phone"]);	
	$clientEmail = htmlspecialchars($_POST["email"]);	
	$clientReview = htmlspecialchars($_POST["review"]);	
	$token = htmlspecialchars($_POST['token']);
	$fileTotal = htmlspecialchars($_POST['fileTotal']);
	$totalPrice = htmlspecialchars($_POST['totalPrice']);
	
	if(isset($_SESSION['user_token']) && $_SESSION['user_token'] == $token) {
		$dir_name = 'clientImages/'.$clientPhone .'_'. $_SESSION['user_token'];

	$emailBody = "
			<!DOCTYPE html>
			<html>
			<head>
				<meta charset='UTF-8'>
			</head>
			<body>
				<h1>Нове замовлення</h1>
				<h2>Ім'я клієнта: ". $clientName ."</h2>
				<h2>Клієнтський номер телефону: ". $clientPhone ."</h2>
				<h2>Клієнтська електронна пошта: ". $clientEmail ."</h2>
				<h2>Огляд клієнта: ". $clientReview ."</h2>

				<h2>Назва клієнтського каталогу: ". $dir_name ."</h2>
				<h2>Загальна сума: ". $totalPrice." грн</h2>
			</body>
			</html>

		";

		if(email($emailBody)) {
			echo "mail_sent";
		}		
	}
}