import { Link } from 'react-router-dom';

function NavBar() {
  return (
    <nav style={{ background: '#eee', padding: '1rem' }}>
      <Link to="/">Home</Link> | 
      <Link to="/shop">Shop</Link> | 
      <Link to="/admin">Admin</Link>
    </nav>
  );
}

export default NavBar;