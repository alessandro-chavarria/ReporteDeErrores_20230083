//Array de metodos (C R U D)
const productsController = {};
import productsModel from "../models/Products.js";

// SELECT
productsController.getProducts = async (req, res) => {
  const products = await productsModel.find();
  res.json(products);
};

// INSERT
productsController.createProducts = async (req, res) => {
  const { name, description, price } = req.body;
  const newProduct = new productsModel({ name, description, price });
  await newProduct.save();
  res.json({ message: "product saved" });
};

// DELETE - CORREGIDO: usar req.params.id (minúscula)
productsController.deleteProducts = async (req, res) => {
  try {
    const deletedProduct = await productsModel.findByIdAndDelete(req.params.id);
    if (!deletedProduct) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }
    res.json({ message: "product deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error al eliminar el producto", error: error.message });
  }
};

// UPDATE - CORREGIDO: quitar la variable stock que no está definida
productsController.updateProducts = async (req, res) => {
  try {
    // Solicito todos los valores
    const { name, description, price } = req.body;
    
    // Actualizo
    const updatedProduct = await productsModel.findByIdAndUpdate(
      req.params.id,
      {
        name,
        description,
        price
      },
      { new: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }

    // muestro un mensaje que todo se actualizo
    res.json({ message: "product updated", product: updatedProduct });
  } catch (error) {
    res.status(500).json({ message: "Error al actualizar el producto", error: error.message });
  }
};

productsController.getSingleProduct = async (req, res) => {
  try {
    const product = await productsModel.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener el producto", error: error.message });
  }
};

export default productsController;