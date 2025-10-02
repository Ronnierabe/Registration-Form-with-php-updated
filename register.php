<?php
$firstName   = htmlspecialchars($_POST['firstName']);
$middleName  = htmlspecialchars($_POST['middleName']);
$lastName    = htmlspecialchars($_POST['lastName']);
$batch       = htmlspecialchars($_POST['batch']);
$technology  = htmlspecialchars($_POST['technology']);
$idNumber    = htmlspecialchars($_POST['idNumber']);
$contact     = htmlspecialchars($_POST['contactNumber']);
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Registration Success</title>
  <link rel="stylesheet" href="assets/style.css">
</head>
<body>
  <div class="container">
    <h2 class="success-title">✅ Registered Successfully!</h2>
    <p class="success-subtitle">Here are your details:</p>

    <table class="details-table">
      <tr><td>First Name:</td><td><?php echo $firstName; ?></td></tr>
      <tr><td>Middle Name:</td><td><?php echo $middleName; ?></td></tr>
      <tr><td>Last Name:</td><td><?php echo $lastName; ?></td></tr>
      <tr><td>Batch:</td><td><?php echo $batch; ?></td></tr>
      <tr><td>Technology:</td><td><?php echo $technology; ?></td></tr>
      <tr><td>ID Number:</td><td><?php echo $idNumber; ?></td></tr>
      <tr><td>Contact:</td><td><?php echo $contact; ?></td></tr>
    </table>

    <a href="index.html"><button class="btn">⬅ Back to Registration</button></a>
  </div>
</body>
</html>
