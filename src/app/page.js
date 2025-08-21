"use client";
import { useState } from "react";
import { removeBackground } from "@imgly/background-removal";
import styles from './page.module.css'
export default function Home() {
  const [image, setImage] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImage(URL.createObjectURL(file));
    setLoading(true);

    try {
      const blob = await removeBackground(file);
      const url = URL.createObjectURL(blob);
      setResult(url);
    } catch (err) {
      console.error("Background removal failed:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    const a = document.createElement("a");
    a.href = result;
    a.download = "background-removed.png";
    a.click();
  };

  return (
    <main className={styles.container}>
      <h1 className={styles.heading}>Background Remover</h1>

      <input type="file" accept="image/*" onChange={handleUpload} className={styles.input} />

      {image && (
        <div className={styles.result}>
          <div>
            <h2 className={styles.secondHeading}>Original</h2>
            <img src={image} alt="original" className={styles.image} />
          </div>
          {loading ? (
            <p className={styles.process}>Processing...</p>
          ) : (
            result && (
              <div>
                <h2 className={styles.secondHeading}>Background Removed</h2>
                <img src={result} alt="result" className={styles.resImage} />
              </div>
            )
          )}
        </div>
      )}

      {result && (
        <button
          onClick={handleDownload}
          className={styles.button}
        >
          Download
        </button>
      )}
    </main>
  );
}
