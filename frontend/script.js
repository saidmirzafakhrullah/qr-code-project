function App() {
  const [type,setType]=React.useState("url");
  const [text,setText]=React.useState("");
  const [currentQR,setCurrentQR]=React.useState("");
  const [history,setHistory]=React.useState([]);

  React.useEffect(()=>loadHistory(),[]);

  function generateQR(){
    if(!text.trim()) return alert("Input tidak boleh kosong!");

    const qrData = type==="email" ? `mailto:${text}` :
                   type==="wa" ? `https://wa.me/${text}` : text;

    setCurrentQR(qrData);
    const box=document.getElementById("qrcode");
    box.innerHTML="";

    new QRCode(box,{text:qrData,width:220,height:220});
  }

  function saveQR(){
    if(!currentQR) return alert("Generate QR dulu!");

    fetch("../backend/simpan.php",{
      method:"POST",
      headers:{"Content-Type":"application/x-www-form-urlencoded"},
      body:`content=${encodeURIComponent(currentQR)}&type=${encodeURIComponent(type)}`
    })
    .then(res=>res.text())
    .then(()=>{
      alert("QR berhasil disimpan!");
      loadHistory();
    });
  }

  function downloadQR(){
    const qrCanvas=document.querySelector("#qrcode canvas");
    if(!qrCanvas) return alert("Generate QR dulu!");

    const link=document.createElement("a");
    link.href=qrCanvas.toDataURL("image/png");
    link.download="qr-code.png";
    link.click();
  }

  function loadHistory(){
    fetch("../backend/get_qr.php")
    .then(res=>res.json())
    .then(data=>setHistory(data));
  }

  function deleteQR(id){
    if(confirm("Hapus QR ini?")){
      fetch("../backend/hapus.php?id="+id).then(()=>loadHistory());
    }
  }

  return (
    <div>
      <div className="modern-header">
        <div className="header-left">
          <div className="modern-logo">⚡</div>
          <div>
            <h2 className="app-name">NexQR Generator</h2>
            <p className="app-desc">Fast • Modern • Dynamic QR Experience</p>
          </div>
        </div>

        <div className="header-right">
          <div className="status-box">ONLINE</div>
          <div className="scan-box">Smart QR System</div>
        </div>
      </div>

      <div className="container py-5">
        <h2 className="text-center text-white mb-4">QR Code Generator</h2>

        <div className="row justify-content-center g-4">
          <div className="col-md-5">
            <div className="card qr-card p-4">
              <h4 className="text-center mb-3">Create QR Code</h4>

              <label className="mb-2">Jenis QR</label>
              <select className="form-select" value={type} onChange={e=>setType(e.target.value)}>
                <option value="url">URL</option>
                <option value="text">Text</option>
                <option value="email">Email</option>
                <option value="wa">WhatsApp</option>
                <option value="payment">Payment</option>
              </select>

              <input
                type="text"
                className="form-control mt-3"
                placeholder="Masukkan data..."
                value={text}
                onChange={e=>setText(e.target.value)}
              />

              <button onClick={generateQR} className="btn btn-primary mt-3">
                Generate QR
              </button>
            </div>
          </div>

          <div className="col-md-5">
            <div className="card qr-card p-4 text-center">
              <h4 className="mb-3">QR Code Result</h4>
              <div id="qrcode"></div>

              <div className="d-grid gap-2 mt-4">
                <button onClick={saveQR} className="btn btn-success">
                  Simpan QR
                </button>

                <button onClick={downloadQR} className="btn btn-primary">
                  Download QR
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="row justify-content-center mt-5">
          <div className="col-md-10">
            <div className="card qr-card p-4">
              <h4 className="text-center mb-4">Riwayat QR Code</h4>

              {history.length===0 ? (
                <p className="text-center text-muted">Belum ada riwayat</p>
              ) : (
                <ul className="list-group">
                  {history.map(item=>(
                    <li key={item.id} className="list-group-item d-flex justify-content-between align-items-center">
                      <div>
                        <strong>{(item.type||"QR").toUpperCase()}</strong><br/>
                        {item.content}<br/>
                        <small>{item.created_at}</small>
                      </div>

                      <button onClick={()=>deleteQR(item.id)} className="btn btn-danger btn-sm">
                        Hapus
                      </button>
                    </li>
                  ))}
                </ul>
              )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);