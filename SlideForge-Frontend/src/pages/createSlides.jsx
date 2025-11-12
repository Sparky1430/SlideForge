import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createSlide } from "../services/slidesService";

const CreateSlides = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    deckId: "",
    title: "",
    content: "",
    order: ""
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      // ⚡ Nouveau format : on envoie un objet complet au service
      const data = await createSlide({
        deckId: parseInt(formData.deckId, 10),
        title: formData.title,
        content: formData.content,
        order: formData.order ? parseInt(formData.order, 10) : undefined
      });

      console.log("✅ Slide créé :", data);
      setSuccess("La diapositive a été créée avec succès !");
      // Redirige vers la page du deck après 2 secondes
      setTimeout(() => navigate(`/create-deck`), 2000);
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message ||
          "❌ Une erreur est survenue lors de la création de la diapositive."
      );
    }
  };

  return (
  <div className="page-container">
    <div className="form-card">
      <h2 className="form-title">Créer une diapositive</h2>

      <form onSubmit={handleSubmit} className="form-content">
        <div className="form-group">
          <label htmlFor="deckId" className="form-label">
            ID du deck
          </label>
          <input
            type="number"
            id="deckId"
            name="deckId"
            value={formData.deckId}
            onChange={handleChange}
            required
            className="form-input"
            placeholder="Entrez l’ID du deck"
          />
        </div>

        <div className="form-group">
          <label htmlFor="title" className="form-label">
            Titre de la diapositive
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            className="form-input"
            placeholder="Ex : Introduction à la physique"
          />
        </div>

        <div className="form-group">
          <label htmlFor="content" className="form-label">
            Contenu
          </label>
          <textarea
            id="content"
            name="content"
            value={formData.content}
            onChange={handleChange}
            required
            rows="4"
            className="form-textarea"
            placeholder="Saisissez le contenu de la diapositive..."
          />
        </div>

        <div className="form-group">
          <label htmlFor="order" className="form-label">
            Ordre (facultatif)
          </label>
          <input
            type="number"
            id="order"
            name="order"
            value={formData.order}
            onChange={handleChange}
            className="form-input"
            placeholder="Ex : 1"
          />
        </div>

        {error && <p className="form-error">{error}</p>}
        {success && <p className="form-success">{success}</p>}

        <button type="submit" className="btn-submit">
          Créer la diapositive
        </button>
      </form>

      <p className="form-footer">
        <button onClick={() => navigate(-1)} className="btn-back">
          ← Retour
        </button>
      </p>
    </div>
  </div>
);

};

export default CreateSlides;
