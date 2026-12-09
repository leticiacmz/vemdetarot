"use client";

import { useState } from "react";

export const CurrentYear = () => {
  const [year] = useState(() => new Date().getFullYear());

  return (
    <p>
      © {year ? `${year} ` : ""}Vem de Tarot. Todos os direitos reservados.
    </p>
  );
};
