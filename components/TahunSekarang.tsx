"use client";

import { useEffect, useState } from "react";

export default function TahunSekarang() {
  const [tahun, setTahun] = useState<number | null>(null);

  useEffect(() => {
    setTahun(new Date().getFullYear());
  }, []);

  return <>{tahun ?? ""}</>;
}
