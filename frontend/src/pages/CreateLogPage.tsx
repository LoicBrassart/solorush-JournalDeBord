/*
- type evt: SubmitEvent<HTMLFormElement>
- headers: { "Content-Type": "application/json" },
- body: JSON.stringify(data),
- const data = Object.fromEntries(formData);

ℹ️ Version formData seul: bonne pour l'upload de fichiers (backend->multer)
*/

import type { SubmitEvent } from "react";

export default function CreateLogPage() {
  const hSubmit = (evt: SubmitEvent<HTMLFormElement>) => {
    evt.preventDefault();
    const formData = new FormData(evt.target);
    const data = Object.fromEntries(formData);

    fetch("http://localhost:3000/logs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
  };

  return (
    <>
      <h1>Créer un nouveau Log</h1>
      <form onSubmit={hSubmit}>
        <label>
          Titre
          <input type="text" name="title" />
        </label>
        <label>
          Contenu
          <textarea name="content"></textarea>
        </label>
        <button type="submit">Enregistrer</button>
      </form>
    </>
  );
}
