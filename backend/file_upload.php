<?php

session_start();  

if(isset($_POST['file_submit'])) {
	$clientPhone = htmlspecialchars($_POST["phone"]);	
	$token = htmlspecialchars($_POST['token']);
	$serialNo = htmlspecialchars($_POST['serialNo']);

	if(isset($_SESSION['user_token']) && $token == $_SESSION['user_token']) {

		$dir_name = 'clientImages/'.$clientPhone .'_'. $_SESSION['user_token'];

		$fileName = $_FILES['image']['name'];
		$fileTmpName = $_FILES['image']['tmp_name'];
		$fileError = $_FILES["image"]["error"];

		switch ($error) {
			case UPLOAD_ERR_OK:
				break;
			
			default:
				die("failed");
				break;
		}
			
		$fileExtension = end(explode('.', $fileName));
		
		$fileNameReal = $_POST['size'] .'_'. $_POST['quantity'] .'_'. $_POST['page'] .'_'. $_POST['border'] .'_'. $serialNo .'.'. $fileExtension;
		
		move_uploaded_file($fileTmpName, $dir_name.'/'.$fileNameReal);

		echo "uploaded";

	} else {
		die('failed');
	}
	
	
}