import { Outlet, useNavigate } from "react-router-dom";
import './Admin.css'

function Admin() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "2rem"}} className="gradient">
     <div className="welcome-title"> <h1 >Admin Dashboard - Svarna Tales</h1></div>
     <h3 className="welcome-title">Maintain the brilliance of your collection..</h3><hr/>
     <div   className="stock-b"> <button
        onClick={() => navigate("stock")}
        className="button"
      >
      <p className="text"> View & Update Collection</p>
      </button><hr/></div>

      <Outlet /> {/* For rendering child route like stock page */}
    </div>
  );
}


export default Admin