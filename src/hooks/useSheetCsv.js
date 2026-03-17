import Papa from "papaparse";
import { useEffect, useMemo, useState } from "react";

function normalizeStatus(raw) {
  const s = String(raw || "").trim().toLowerCase();
  if (/(vendido|no disponible|agotado)/.test(s)) return "vendido";
  if (/(apartado|reservado)/.test(s)) return "apartado";
  if (/(disponible|available|true|sí|si|1)/.test(s)) return "disponible";
  return "desconocido";
}

function normalizeRow(row) {
  const keyMap = {
    image: ["image", "imagen", "img", "foto"],
    imageAlt: ["imageAlt", "imagealt", "alt", "Image Alt", "altimg"],
    name: ["name", "nombre"],
    gender: ["gender", "sexo"],
    color: ["color"],
    age: ["age", "edad"],
    description: ["description", "desc", "descripción", "descripcion", "temperamento"],
    status: ["status", "estado"],
    id: ["id", "ID"],
  };

  const out = {};
  for (const [stdKey, variants] of Object.entries(keyMap)) {
    for (const v of variants) {
      if (row?.[v] !== undefined && row?.[v] !== "") {
        out[stdKey] = row[v];
        break;
      }
    }
  }
  return out;
}

function useSheetCsv(csvUrl) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!csvUrl) {
      setError(new Error("Falta CSV URL"));
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetch(csvUrl, { cache: "no-store", signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.text();
      })
      .then((text) => {
        const parsed = Papa.parse(text, { header: true, skipEmptyLines: true });
        if (parsed.errors?.length) console.warn("PapaParse:", parsed.errors);

        const validRows = (parsed.data || []).filter((r) => {
          const norm = normalizeRow(r);
          return norm.name && String(norm.name).trim();
        });

        setRows(validRows);
      })
      .catch((err) => {
        if (err.name !== "AbortError") setError(err);
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [csvUrl]);

  const items = useMemo(() => {
    return rows.map((r, i) => {
      const norm = normalizeRow(r);
      const status = normalizeStatus(norm.status);

      return {
        id: norm.id || `${i}`,
        name: norm.name || "",
        image: norm.image || "",
        imageAlt: norm.imageAlt || norm.name || "Foto",
        gender: norm.gender || "",
        color: norm.color || "",
        age: norm.age || "",
        description: norm.description || "",
        status,
        raw: r,
      };
    });
  }, [rows]);

  return { items, loading, error };
}

export default useSheetCsv;