<?php

session_start();

if(isset($_POST["init_submit"])) {
	
	$clientPhone = htmlspecialchars($_POST["phone"]);
	$token = htmlspecialchars($_POST["token"]);

	if(!empty($clientPhone) || !empty($token)) {
		
		if (isset($_SESSION['user_token']) && $token == $_SESSION['user_token']) {
			
			$dir_name = 'clientImages/'.$clientPhone .'_'. $_SESSION['user_token'];
			
			mkdir($dir_name);
			
			echo "init_success";
		
		} else {
			
			die('failed');
		
		}
		
	} else {
		
		die('failed');
	
	}
	
	
} else {
	die('failed');
}