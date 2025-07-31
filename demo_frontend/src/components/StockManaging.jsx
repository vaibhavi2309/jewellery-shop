import { useEffect, useState } from 'react'
import axios from 'axios';
import { Button } from 'react-bootstrap';
import './StockManaging.css'

const API_URL = "http://localhost:8080/shops";

function StockManaging() {
  const [jewellery, setJewellery] = useState([]);
  const [nameOfItem, setNameOfItem] = useState("");
  const [itemsLeft, setItemsLeft] = useState("");
  const [lastUpdated, setLastUpdated] = useState("");
  const [editingId, setEditingId] = useState(null);

  const fetchJewellery = async () => {
    try {
      const res = await axios.get(API_URL);
      setJewellery(res.data);
    } catch (error) {
      console.log("Error fetching jewellery data", error);
    }
  };

  useEffect(() => {
    fetchJewellery();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = { nameOfItem, itemsLeft, lastUpdated };

    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, data);
        setEditingId(null);
      } else {
        await axios.post(API_URL, data);
      }
      setNameOfItem("");
      setItemsLeft("");
      setLastUpdated("");
      fetchJewellery();
    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setNameOfItem(item.nameOfItem);
    setItemsLeft(item.itemsLeft);
    setLastUpdated(item.lastUpdated);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchJewellery();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <div>
      <h1></h1>

        <form onSubmit={handleSubmit} className='py-5 d-flex flex-column w-50 mx-auto border border-2 border-dark rounded-3 p-4 align-items-center justify-content-evenly' style={{ height: '350px' }}>
          <h3 className="txt">Polish Your Inventory to Perfection</h3>

          <input type='text' placeholder='Name of Item' value={nameOfItem} onChange={(e) => { setNameOfItem(e.target.value) }} className='w-75' />

          <input type='number' placeholder='Items Left' value={itemsLeft} onChange={(e) => { setItemsLeft(e.target.value) }} className='w-75' />

          <input type='date' placeholder='Last Updated' value={lastUpdated} onChange={(e) => { setLastUpdated(e.target.value) }} className='w-75' />

          <Button type='submit' variant="outline-warning"className='w-75'>{editingId ? "Update" : "Add"}</Button>
        </form>
        
        <table border="1" cellPadding="10" cellSpacing="0" className='mx-auto m-4' style={{border:'1px solid black',borderCollapse:'collapse'}}>

          <thead>
            <tr className='border border-2 border-dark rounded-3'>
              <th >ID</th>
              <th >Name of Item</th>
              <th >Items Left</th>
              <th >Last Updated</th>
              <th >Actions</th>
            </tr>
          </thead>

          <tbody>
            {jewellery.length > 0 ? jewellery.map((item) => {
              return (
                <tr key={item.id} className='border border-2 border-dark rounded-3'>
                  <td >{item.id}</td>
                  <td >{item.nameOfItem}</td>
                  <td >{item.itemsLeft}</td>
                  <td >{item.lastUpdated}</td>
                  <td >
                    <Button className='m-2' variant='outline-dark' onClick={() => { handleEdit(item) }}>Edit</Button>
                    <Button className='m-2' variant='outline-danger' onClick={() => { handleDelete(item.id) }}>Delete</Button>
                  </td>
                </tr>
              )
            }) : <tr><td colSpan="5"><h3 className='text-center'>No items found</h3></td></tr>}
          </tbody>

        </table>
      </div>
    </>
  )
}

export default StockManaging;
