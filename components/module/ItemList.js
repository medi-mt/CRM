import FormInput from './FormInput'

function ItemList({ form, setForm }) {

    const { products } = form

    const addHnadler = () => {
        setForm({ ...form, products: [...products, { name: "", price: "", qty: "" }] })
    }
    const changeHandler = (e, index) => {
        const { name, value } = e.target
        const newProduct = [...products]
        newProduct[index][name] = value
        setForm({ ...form, products: newProduct })
    }

    const deleteHandler = (index) => {
        const newProduct = [...products]
        newProduct.splice(index, 1)
        setForm({ ...form, products: newProduct })
    }



    return (
        <div className='item-list'>
            <p>Purchased products</p>
            {
                products.map((product, index) => (
                    <div className="form-input__list">
                        <FormInput
                            name="name"
                            label="Product Name"
                            type="text"
                            value={product.name}
                            onChange={(e) => changeHandler(e, index)}
                        />
                        <div>
                            <FormInput
                                name="price"
                                label="Price"
                                type="text"
                                value={product.price}
                                onChange={(e) => changeHandler(e, index)}
                            />
                            <FormInput
                                name="qty"
                                label="Qty"
                                type="number"
                                value={product.qty}
                                onChange={(e) => changeHandler(e, index)}
                            />
                        </div>
                        <button onClick={() => deleteHandler(index)}>Remove</button>
                    </div>
                )


                )
            }
            <button onClick={addHnadler}>Add Item</button>

        </div>
    )
}

export default ItemList