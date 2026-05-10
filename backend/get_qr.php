<?php

include "koneksi.php";

$result = mysqli_query(
  $conn,
  "SELECT * FROM qr_history ORDER BY id DESC"
);

$data = [];

while($row = mysqli_fetch_assoc($result)) {
  $data[] = $row;
}

echo json_encode($data);

?>