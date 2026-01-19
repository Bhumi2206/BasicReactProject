const Navigation = () => {
  return (
     <nav className="container">
       <div className="logo">
         <img className = "img"src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0YBuJKveWy-Zu9HC7sBF3O3BRHrrkiA40YQ&s" alt="logo" />
       </div>
       <ul>
         <li href="#">MENU</li>
         <li href="#">LOCATION</li>
         <li href="#">ABOUT</li>
         <li href="#">CONTACT</li>
       </ul>


       <button >Login</button>
    </nav>
  );
};

export default Navigation;