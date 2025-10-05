import { useNavigate, NavLink } from 'react-router-dom';

export function AppHeader() {
   const navigate = useNavigate();

   return (
      <header className={`app-header`}>
         <section className="container">
            <h1>Miss Toys</h1>
            {/* <button onClick={() => navigate(-1)}>Back</button> */}
            <nav>
               <NavLink to="/">Home</NavLink>
               {/* <NavLink to="/about">About</NavLink> */}
               <NavLink to="/toy">Toys</NavLink>
            </nav>
         </section>
         {/* <section className="container">
            {user && (
               <span className="user-info">
                  {user.imgUrl && <img src={user.imgUrl} />}
                  {user.fullname}
                  <span className="score">{user.balance?.toLocaleString()}</span>
                  <button onClick={onLogout}>Logout</button>
               </span>
            )}
            {!user && (
               <div className="user-info">
                  <LoginSignup onLogin={onLogin} onSignup={onSignup} />
               </div>
            )}
         </section> */}
      </header>
   );
}
