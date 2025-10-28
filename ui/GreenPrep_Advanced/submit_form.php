<?php
header('Content-Type: application/json; charset=utf-8');
if($_SERVER['REQUEST_METHOD'] !== 'POST'){
  http_response_code(405);
  echo json_encode(['success'=>false,'message'=>'Method not allowed']);
  exit;
}
$name = isset($_POST['name']) ? trim($_POST['name']) : '';
$email = isset($_POST['email']) ? trim($_POST['email']) : '';
$phone = isset($_POST['phone']) ? trim($_POST['phone']) : '';
$course = isset($_POST['course']) ? trim($_POST['course']) : '';
if($name === '' || $email === ''){
  http_response_code(400);
  echo json_encode(['success'=>false,'message'=>'Vui lòng điền đầy đủ tên và email.']);
  exit;
}
$line = [date('c'), $name, $email, $phone, $course];
$fp = fopen('submissions.csv', 'a');
if($fp){
  fputcsv($fp, $line);
  fclose($fp);
  echo json_encode(['success'=>true,'message'=>'Cảm ơn, đăng ký của bạn đã được gửi.']);
  exit;
} else {
  http_response_code(500);
  echo json_encode(['success'=>false,'message'=>'Không thể lưu dữ liệu.']);
  exit;
}
?>