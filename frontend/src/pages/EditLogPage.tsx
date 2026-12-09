import { useEffect, useState, type SubmitEvent } from "react";
import { useNavigate, useParams } from "react-router";
import type { Log } from "../types/Log";
import { toast } from "react-toastify";

export default function EditLogPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [log, setLog] = useState<Log | null>(null);

  useEffect(() => {
    async function fetchData() {
      const rawData = await fetch(`http://localhost:3000/logs/${id}`);
      const cleanData = (await rawData.json()) as Log;
      setLog(cleanData);
    }
    fetchData();
  }, []);

  const hSubmit = async (evt: SubmitEvent<HTMLFormElement>) => {
    evt.preventDefault();
    const formData = new FormData(evt.target);
    const data = Object.fromEntries(formData);

    await fetch(`http://localhost:3000/logs/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    navigate(`/${id}`);
    toast("Article modifié avec succès !");
  };

  if (log === null) {
    return <p>Waiting for Log n°{id}...</p>;
  }

  return (
    <article>
      <h1>
        Edition du Log n°{id}: {log.title}
      </h1>
      <form onSubmit={hSubmit}>
        <label>
          Titre
          <input type="text" name="title" defaultValue={log.title} />
        </label>
        <label>
          Contenu
          <textarea name="content" defaultValue={log.content}></textarea>
        </label>
        <button type="submit">Enregistrer</button>
      </form>
    </article>
  );
}
