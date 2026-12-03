import { useState } from "react";
import { dataUsers, type User } from "./data";
import styles from "./styles.module.css";
import { UserCard } from "./UserCard";
import { UserForm } from "./UserForm";

export const Users = () => {
  const [users, setUsers] = useState<User[]>(dataUsers);

  // 1. Estados para controlar el formulario y la acción (crear o editar)
  const [showForm, setShowForm] = useState(false);
  // ¿El formulario está abierto o cerrado? (showForm: boolean)

  const [formMode, setFormMode] = useState<"create" | "edit">("create");
  // ¿Qué acción estamos haciendo? Saber si estamos creando uno nuevo o editando uno existente (formMode: 'create' | 'edit').

  const [userToEdit, setUserToEdit] = useState<User | null>(null);
  // ¿A qué usuario estamos editando? (userToEdit: User | null). Si estamos creando, este valor será null.

  // 2. Función para abrir el formulario en modo CREAR
  const handleOpenCreate = () => {
    setFormMode("create");
    setUserToEdit(null); // No hay usuario a editar
    setShowForm(true);
  };

  // 3. Función para abrir el formulario en modo EDITAR (capturando el ID)
  const handleOpenEdit = (id: number) => {
    const foundUser = users.find((user) => user.id === id);
    if (foundUser) {
      setFormMode("edit");
      setUserToEdit(foundUser); // Guardamos el usuario encontrado para pasárselo al form
      setShowForm(true);
    }
  };

  // 4. Función única que decide si guarda un nuevo usuario o actualiza uno existente
  const handleSaveUser = (userValues: Partial<User>) => {
    if (formMode === "create") {
      // Lógica de CREACIÓN
      const newUser: User = {
        id: Date.now(),
        name: userValues.name || "Sin nombre",
        email: userValues.email || "",
        phone: userValues.phone || "",
        website: userValues.website || "",
        address: {
          street: "Calle por defecto",
          suite: "Apto 1",
          city: "Ciudad",
          zipcode: "00000",
          geo: { lat: "0", lng: "0" },
        },
        company: {
          name: "Empresa por defecto",
          catchPhrase: "Frase",
          bs: "Servicios",
        },
      };
      setUsers([...users, newUser]);
    } else if (formMode === "edit" && userToEdit) {
      // Lógica de EDICIÓN
      const updatedUsers = users.map((user) => {
        if (user.id === userToEdit.id) {
          return { ...user, ...userValues }; // Sobrescribimos con los nuevos valores del form
        }
        return user;
        // Si el id del usuario no coincide con el que estamos editando, simplemente lo retorna tal cual está, sin hacerle ningún cambio.
      });
      setUsers(updatedUsers);
    }

    // Cerramos el formulario al terminar
    setShowForm(false);
    setUserToEdit(null);
  };

  const deleteUser = (id: number) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  return (
    <>
      <h2> ACTUALIZAR ESTADOS CON OBJETOS Y ARRAYS - v2</h2>
      <div style={{ width: "100%", marginBottom: "2rem", textAlign: "center" }}>
        {/* Botón que abre el formulario para CREAR */}
        <button
          onClick={handleOpenCreate}
          style={{ padding: "0.5rem 1rem", cursor: "pointer" }}
        >
          Añadir Nuevo Usuario (Formulario)
        </button>
      </div>

      <div className={styles.container}>
        {users.map((user) => (
          <UserCard
            key={user.id}
            user={user}
            onEdit={handleOpenEdit} // Conectamos con nuestra nueva función de edición
            onDelete={deleteUser}
          />
        ))}
      </div>

      {/* Renderizado condicional del Formulario */}
      {showForm && (
        <UserForm
          initialUser={userToEdit}
          onSave={handleSaveUser}
          onCancel={() => setShowForm(false)}
        />
      )}
    </>
  );
};
