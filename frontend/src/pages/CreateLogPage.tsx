import type { SubmitEvent } from "react";

export default function CreateLogPage() {
  const hSubmit = (evt: SubmitEvent) => {
    evt.preventDefault();
    console.log("form soumis !");
    const formData = new FormData(evt.target);
    const data = Object.fromEntries(formData);

    fetch("http://localhost:3000/logs", {
      method: "POST",
      body: JSON.stringify(data),
      headers: { "Content-type": "application/json" },
    });
  };

  return (
    <form onSubmit={hSubmit}>
      <label>
        Titre
        <input type="text" name="title" />
      </label>
      <label>
        Contenu
        <textarea name="content"></textarea>
      </label>
      <input type="submit" value="Enregistrer" />
    </form>
  );
}
