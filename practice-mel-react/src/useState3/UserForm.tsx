import { useState, type FormEvent } from "react";
import type { User } from "./data";
import styles from "./styles.module.css";

interface UserFormProps {
  initialUser?: User | null; // Si viene un usuario, es para editar. Si no, es para crear.
  onSave: (userValues: Partial<User>) => void; // Función que se ejecuta al guardar
  onCancel: () => void; // Función para cerrar el formulario
}

/* Solo se encarga de mostrar inputs, capturar lo que escribes con useState local y enviarlo hacia arriba. */

/* Si initialUser tiene datos (ej. al editar a Carlos), los inputs arrancan llenos con los datos de Carlos./*

 /* Si initialUser está vacío/null (al crear), los inputs arrancan vacíos (""). */
export const UserForm = ({ initialUser, onSave, onCancel }: UserFormProps) => {
  // Estado local para los inputs del formulario
  const [name, setName] = useState(initialUser?.name || "");
  const [email, setEmail] = useState(initialUser?.email || "");
  const [phone, setPhone] = useState(initialUser?.phone || "");
  const [website, setWebsite] = useState(initialUser?.website || "");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    // Empaquetamos los datos que el usuario escribió
    const userData = {
      name: name,
      email: email,
      phone: phone,
      website: website,
    };

    onSave(userData);
  };

  return (
    <div className={styles.formOverlay}>
      <form
        onSubmit={handleSubmit}
        className={styles.formContainer}
      >
        <h3>{initialUser ? "Editar Usuario" : "Crear Nuevo Usuario"}</h3>

        <div className={styles.formGroup}>
          <label>Nombre:</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label>Teléfono:</label>
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label>Sitio Web:</label>
          <input
            type="text"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            required
          />
        </div>

        <div className={styles.formActions}>
          <button
            type="button"
            onClick={onCancel}
            className={styles.cancelButton}
          >
            Cancelar
          </button>
          <button
            type="submit"
            className={styles.saveButton}
          >
            Guardar
          </button>
        </div>
      </form>
    </div>
  );
};
