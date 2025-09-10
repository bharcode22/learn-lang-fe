import { useLanguage } from "../context/LanguageContext";

function Navbar() {
  const { lang, setLang } = useLanguage();

  const handleChange = (e) => {
    setLang(e.target.value);
  };

  return (
    <nav style={{ padding: "10px", background: "#eee" }}>
      <select value={lang} onChange={handleChange}>
        <option value="en">English</option>
        <option value="id">Indonesian</option>
        <option value="fr">French</option>
        <option value="de">German</option>
        <option value="es">Spanish</option>
      </select>
    </nav>
  );
}

export default Navbar;
