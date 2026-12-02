const cargarFirestore = () => import("../../../firebase/firestore.js");

export const obtenerProductos = async () => {
  const { collection, db, getDocs } = await cargarFirestore();
  const respuesta = await getDocs(collection(db, "productos"));

  return respuesta.docs.map((documento) => ({
    ...documento.data(),
    id: documento.id,
  }));
};

export const crearProducto = async (producto) => {
  const { addDoc, collection, db } = await cargarFirestore();
  const nuevoProducto = await addDoc(collection(db, "productos"), producto);
  return { ...producto, id: nuevoProducto.id };
};

export const actualizarProducto = async (id, producto) => {
  const { db, doc, updateDoc } = await cargarFirestore();
  await updateDoc(doc(db, "productos", id), producto);
  return { ...producto, id };
};

export const eliminarProducto = async (id) => {
  const { db, doc, deleteDoc } = await cargarFirestore();
  await deleteDoc(doc(db, "productos", id));
};
