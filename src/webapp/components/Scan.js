const WebScan = () => {
  const [manualCode, setManualCode] = useState('');

  const handleSubmit = () => {
    setResult({ code: manualCode });
    // ... call api
  }
  
  return (
    <div>
      <h2>Enter Barcode Manually</h2>
      <input 
        type="text" 
        value={manualCode} 
        onChange={(e) => setManualCode(e.target.value)} 
      />
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}