import React, { useState } from "react";
import styles from "./App.module.css";

const cleanAndParse = (value) => {
  if (value === null || value === "" || isNaN(parseFloat(String(value).replace(/,/g, "")))) {
    return null;
  }
  return parseFloat(String(value).replace(/,/g, ""));
};

const formatNumber = (value) => {
  if (isNaN(value) || value === null) {
    return "";
  }
  return value.toLocaleString("en-US");
};

const handleKeyPress = (e) => {
  const charCode = e.charCode;
  if (charCode !== 46 && charCode !== 44 && (charCode < 48 || charCode > 57)) {
    e.preventDefault();
  }
};

function App() {
  const [rate, setRate] = useState("");
  const [dollar, setDollar] = useState("");
  const [rial, setRial] = useState("");

  const handleRateChange = (e) => {
    const value = e.target.value;
    setRate(value);
  };

  const handleDollarChange = (e) => {
    const value = e.target.value;
    setDollar(value);
    const numericDollar = cleanAndParse(value);
    const numericRate = cleanAndParse(rate);
    
    if (numericDollar !== null && numericRate !== null) {
      setRial(formatNumber(numericDollar * numericRate));
    } else {
      setRial("");
    }
  };

  const handleRialChange = (e) => {
    const value = e.target.value;
    setRial(value);
    const numericRial = cleanAndParse(value);
    const numericRate = cleanAndParse(rate);

    if (numericRial !== null && numericRate !== null && numericRate !== 0) {
      setDollar(formatNumber(numericRial / numericRate));
    } else {
      setDollar("");
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2 className={styles.title}>تبدیل ارز دلار ⇄ ریال</h2>
        
        <div className={styles.inputGroup}>
          <label className={styles.label}>نرخ دلار (ریال)</label>
          <input
            type="text"
            className={styles.input}
            value={rate}
            onChange={handleRateChange}
            onKeyPress={handleKeyPress}
            placeholder="نرخ تبدیل"
          />
        </div>

        <div className={styles.inputGroup}>
          <label className={styles.label}>مقدار به دلار</label>
          <input
            type="text"
            className={styles.input}
            value={dollar}
            onChange={handleDollarChange}
            onKeyPress={handleKeyPress}
            placeholder="مبلغ دلار"
          />
        </div>

        <div className={styles.inputGroup}>
          <label className={styles.label}>مقدار به ریال</label>
          <input
            type="text"
            className={styles.input}
            value={rial}
            onChange={handleRialChange}
            onKeyPress={handleKeyPress}
            placeholder="مبلغ ریال"
          />
        </div>
      </div>
    </div>
  );
}

export default App;