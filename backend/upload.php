<?php

session_start();  

if(isset($_POST['submit'])) {
	$clientName = htmlspecialchars($_POST['name']);
	$clientPhone = htmlspecialchars($_POST["phone"]);
	$clientEmail = htmlspecialchars($_POST['email']);
	$clientReview = htmlspecialchars($_POST['review']);
	$clientTotalPrice = htmlspecialchars($_POST['totalPrice']);
	
	$fileTotal = htmlspecialchars($_POST['fileTotal']);
	
	$dir_name = 'clientImages/'.$clientPhone .'_'. $_SESSION['user_token'];

	$fileNames = $_FILES['image']['name'];
	$fileTmpNames = $_FILES['image']['tmp_name'];
	$fileErrors = $_FILES["image"]["error"];

	foreach ($fileErrors as $key => $error) {
		switch ($error) {
			case UPLOAD_ERR_OK:
				break;
			
			default:
				die("failed");
				break;
		}
	}

	mkdir($dir_name);
	foreach ($fileTmpNames as $key => $tmp_name) {
		
		$fileExtension = end(explode('.', $fileNames[$key]));
		
		$fileNameReal = $_POST['size'][$key] .'_'. $_POST['quantity'][$key] .'_'. $_POST['page'][$key] .'_'. $_POST['border'][$key] .'_'. $key .'.'. $fileExtension;
		
		move_uploaded_file($tmp_name, $dir_name.'/'.$fileNameReal);
	}


	$emailBody = "

		<h1>New order</h1>
		<h2>Client Name:". $clientName ."</h2>
		<h2>Client Phone no:". $clientPhone ."</h2>
		<h2>Client Email:". $clientEmail ."</h2>
		<h2>Client review". $clientReview ."</h2>

		<h2>Client Directory Name". $dir_name ."</h2>
		<h2>Total price:". $clientTotalPrice."</h2>

	";

	require 'email.php';

	email($emailBody);

	echo "success";
}