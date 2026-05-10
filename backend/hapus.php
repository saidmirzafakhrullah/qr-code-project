<?php

include "koneksi.php";

$id = $_GET['id'];

mysqli_query(
  $conn,
  "DELETE FROM qr_history WHERE id = $id"
);

?>