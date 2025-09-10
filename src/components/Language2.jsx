import { useEffect, useRef } from "react";
import { useLanguage } from "../context/LanguageContext";
import { translateNodes } from "../utils/translator";

function Language() {
  const divRef = useRef(null);
  const { lang } = useLanguage();

  useEffect(() => {
    if (divRef.current) {
      translateNodes(divRef.current, lang);
    }
  }, [lang]);

  return (
    <div ref={divRef} style={{ marginTop: "20px" }}>
      <h1>Halo Dunia</h1>
      <p>
        Ini adalah contoh konten <strong>dengan struktur HTML</strong> yang akan
        diterjemahkan otomatis.
      </p>
      <ul>
        <li>Paragraf pertama</li>
        <li>Paragraf kedua</li>
      </ul>
    </div>
  );
}

export default Language;
