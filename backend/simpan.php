<?php

include "koneksi.php";

$content = $_POST['content'];
$type = $_POST['type'];

$query = "INSERT INTO qr_history(content, type)
VALUES('$content', '$type')";

mysqli_query($conn, $query);

?>